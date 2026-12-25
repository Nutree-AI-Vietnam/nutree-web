import { requestAdminJson } from '@/lib/mealtrack-admin-api';
import type { MealTrackAdminEnvironment } from '@/types/meal-catalog';
import type { AffiliateApplicationListResponse } from '@/types/affiliate-application-admin';

export function fetchAffiliateApplications(
  params: { limit: number; offset: number; market?: string; utmSource?: string },
  token: string,
  environment: MealTrackAdminEnvironment
): Promise<AffiliateApplicationListResponse> {
  const search = new URLSearchParams({ limit: String(params.limit), offset: String(params.offset) });
  if (params.market?.trim()) search.set('market', params.market.trim());
  if (params.utmSource?.trim()) search.set('utm_source', params.utmSource.trim());
  return requestAdminJson(`/affiliate-applications?${search.toString()}`, token, environment);
}

function csvCell(value: string | null | undefined): string {
  let text = value ?? '';
  const first = text[0];
  if (
    first === '=' ||
    first === '+' ||
    first === '-' ||
    first === '@' ||
    first === '\t' ||
    first === '\r'
  ) {
    text = `'${text}`;
  }
  if (text.includes('"') || text.includes(',') || text.includes('\n') || text.includes('\r')) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function affiliateApplicationsCsv(items: AffiliateApplicationListResponse['items']): string {
  const header = [
    'id',
    'created_at',
    'name',
    'email',
    'platform',
    'channel_url',
    'market',
    'locale',
    'note',
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_content',
    'user_agent',
    'status',
  ];
  const rows = items.map((item) =>
    [
      item.id,
      item.created_at,
      item.name,
      item.email,
      item.platform,
      item.channel_url,
      item.market,
      item.locale,
      item.note,
      item.utm_source,
      item.utm_medium,
      item.utm_campaign,
      item.utm_content,
      item.user_agent,
      item.status,
    ]
      .map(csvCell)
      .join(',')
  );
  return [header.join(','), ...rows].join('\n');
}
