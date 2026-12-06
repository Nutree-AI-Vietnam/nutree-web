import type { MealTrackAdminEnvironment } from '@/types/meal-catalog';
import type { CrmCounts, CrmListParams, CrmListResponse, CrmSegment, CrmStatus, CrmUser } from '@/types/crm-admin';

/*
 * The CRM page reads `crm.crm_users` straight from the Neon Data API (a
 * PostgREST-compatible endpoint), with no MealTrack backend call. Meals logged
 * in the last 30 days come from `crm.crm_user_activity`, asked only for the
 * rows on screen: counting them for every user made the page take seconds. The request
 * carries the admin's Firebase ID token; the Data API checks it against
 * Firebase's JWKS (audience = project id) and runs the query as the role in
 * the token's `role` claim. Only accounts given role=crm_admin by
 * `scripts/set_crm_admin_claim.py` in mealtrack_backend can read the views.
 */

const DATA_API_URLS: Record<MealTrackAdminEnvironment, string | undefined> = {
  sit: process.env.NEXT_PUBLIC_NEON_DATA_API_SIT_URL,
  prod: process.env.NEXT_PUBLIC_NEON_DATA_API_PROD_URL,
};

const VIEW = 'crm_users';
const ACTIVITY_VIEW = 'crm_user_activity';
/** Ids per activity request, so the URL stays well under proxy limits. */
const ACTIVITY_BATCH = 150;

export class CrmDataApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number
  ) {
    super(message);
    this.name = 'CrmDataApiError';
  }
}

export function crmDataApiUrl(environment: MealTrackAdminEnvironment): string | undefined {
  return DATA_API_URLS[environment]?.replace(/\/$/, '');
}

/** PostgREST reserves these in filter values; an email never needs them. */
function cleanSearch(value: string): string {
  return value.trim().toLowerCase().replace(/[*,()"\\%]/g, '');
}

/** The query string for one page of the view. Exported for tests. */
export function buildCrmQuery(params: CrmListParams): URLSearchParams {
  const query = new URLSearchParams();
  query.set('select', '*');
  const q = cleanSearch(params.q);
  if (q) query.set('email', `ilike.*${q}*`);
  if (params.statuses.length) query.set('crm_status', `in.(${params.statuses.join(',')})`);
  if (params.segments.length) query.set('segment', `in.(${params.segments.join(',')})`);
  if (params.platform !== 'all') query.set('platform', `eq.${params.platform}`);
  const direction = params.ascending ? 'asc' : 'desc';
  const order = [`${params.sort}.${direction}.nullslast`];
  if (params.sort === 'priority') order.push('last_accessed.desc.nullslast');
  order.push('user_id.asc');
  query.set('order', order.join(','));
  query.set('limit', String(params.limit));
  query.set('offset', String(params.offset));
  return query;
}

/** `Content-Range: 0-49/1234` (or `*\/1234` for an empty page) → 1234. */
export function totalFromContentRange(header: string | null, fallback: number): number {
  const total = header?.split('/')[1];
  if (!total || total === '*') return fallback;
  const parsed = Number(total);
  return Number.isFinite(parsed) ? parsed : fallback;
}

async function request(
  environment: MealTrackAdminEnvironment,
  token: string,
  query: URLSearchParams,
  countExact = false,
  view = VIEW
): Promise<Response> {
  const base = crmDataApiUrl(environment);
  if (!base) {
    throw new CrmDataApiError(
      `Chưa cấu hình NEXT_PUBLIC_NEON_DATA_API_${environment.toUpperCase()}_URL cho ${environment.toUpperCase()}.`
    );
  }
  const headers: Record<string, string> = {
    Accept: 'application/json',
    Authorization: `Bearer ${token}`,
  };
  if (countExact) headers.Prefer = 'count=exact';
  const response = await fetch(`${base}/${view}?${query.toString()}`, { headers, cache: 'no-store' });
  if (!response.ok) {
    throw new CrmDataApiError(await readError(response), response.status);
  }
  return response;
}

async function readError(response: Response): Promise<string> {
  const text = await response.text();
  let message = text;
  try {
    const body = JSON.parse(text) as { message?: string; code?: string };
    message = body.message ?? text;
    if (body.code === '42501') {
      return 'Tài khoản này chưa có quyền đọc CRM (thiếu claim role=crm_admin). Chạy scripts/set_crm_admin_claim.py rồi đăng nhập lại.';
    }
  } catch {
    // Not JSON: keep the text.
  }
  if (response.status === 401) return 'Data API từ chối token. Kiểm tra JWKS và audience Firebase trong cài đặt Data API, hoặc đăng nhập lại.';
  return message || `Data API trả về ${response.status}.`;
}

export async function fetchCrmUsers(
  params: CrmListParams,
  token: string,
  environment: MealTrackAdminEnvironment
): Promise<CrmListResponse> {
  const response = await request(environment, token, buildCrmQuery(params), true);
  const rows = (await response.json()) as Omit<CrmUser, 'meals_30d'>[];
  const items = await withActivity(rows, token, environment);
  return { items, total: totalFromContentRange(response.headers.get('content-range'), items.length) };
}

/** The query for the meal counts of these users. Exported for tests. */
export function buildActivityQuery(userIds: string[]): URLSearchParams {
  const ids = userIds.map((id) => `"${id.replaceAll('"', '')}"`).join(',');
  return new URLSearchParams({ select: 'user_id,meals_30d', user_id: `in.(${ids})` });
}

/** Adds meals_30d to each row from `crm_user_activity`, a batch of ids at a time. */
async function withActivity(
  rows: Omit<CrmUser, 'meals_30d'>[],
  token: string,
  environment: MealTrackAdminEnvironment
): Promise<CrmUser[]> {
  const meals = new Map<string, number>();
  for (let start = 0; start < rows.length; start += ACTIVITY_BATCH) {
    const ids = rows.slice(start, start + ACTIVITY_BATCH).map((row) => row.user_id);
    const response = await request(environment, token, buildActivityQuery(ids), false, ACTIVITY_VIEW);
    for (const row of (await response.json()) as { user_id: string; meals_30d: number }[]) {
      meals.set(row.user_id, Number(row.meals_30d) || 0);
    }
  }
  return rows.map((row) => ({ ...row, meals_30d: meals.get(row.user_id) ?? null }));
}

/** Counts per status and per segment for the whole view, in one grouped query. */
export async function fetchCrmCounts(token: string, environment: MealTrackAdminEnvironment): Promise<CrmCounts> {
  const query = new URLSearchParams({ select: 'crm_status,segment,count()' });
  const response = await request(environment, token, query);
  const rows = (await response.json()) as { crm_status: CrmStatus; segment: CrmSegment; count: number }[];
  return foldCounts(rows);
}

export function foldCounts(rows: { crm_status: CrmStatus; segment: CrmSegment; count: number }[]): CrmCounts {
  const counts: CrmCounts = { byStatus: {}, bySegment: {}, total: 0 };
  for (const row of rows) {
    const count = Number(row.count) || 0;
    counts.byStatus[row.crm_status] = (counts.byStatus[row.crm_status] ?? 0) + count;
    counts.bySegment[row.segment] = (counts.bySegment[row.segment] ?? 0) + count;
    counts.total += count;
  }
  return counts;
}

/** Every row the filters match, a page at a time, for CSV export. */
export async function fetchAllCrmUsers(
  params: Omit<CrmListParams, 'limit' | 'offset'>,
  token: string,
  environment: MealTrackAdminEnvironment,
  maxRows = 20_000
): Promise<CrmUser[]> {
  const pageSize = 1000;
  const rows: CrmUser[] = [];
  for (let offset = 0; offset < maxRows; offset += pageSize) {
    const page = await fetchCrmUsers({ ...params, limit: pageSize, offset }, token, environment);
    rows.push(...page.items);
    if (page.items.length < pageSize) break;
  }
  return rows;
}

const CSV_COLUMNS: (keyof CrmUser)[] = [
  'email',
  'display_name',
  'crm_status',
  'segment',
  'product_id',
  'platform',
  'created_at',
  'last_accessed',
  'purchased_at',
  'expires_at',
  'cancelled_at',
  'subscription_count',
  'meals_30d',
  'language_code',
];

export function crmUsersToCsv(rows: CrmUser[]): string {
  const escape = (value: unknown) => {
    if (value === null || value === undefined) return '';
    let text = String(value);
    // A leading = + - @ would run as a formula in a spreadsheet.
    if (/^[=+\-@]/.test(text)) text = `'${text}`;
    return /[",\n\r]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  };
  const lines = [CSV_COLUMNS.join(',')];
  for (const row of rows) lines.push(CSV_COLUMNS.map((column) => escape(row[column])).join(','));
  return `\uFEFF${lines.join('\r\n')}\r\n`;
}
