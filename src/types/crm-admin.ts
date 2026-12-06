/** One row of `crm.crm_users`, read through the Neon Data API. */
export type CrmStatus = 'free' | 'lifetime' | 'active' | 'billing_issue' | 'cancelling' | 'expired' | 'refunded';

export type CrmSegment =
  | 'fix_billing'
  | 'save_cancelling'
  | 'winback_recent'
  | 'winback_engaged'
  | 'convert_new'
  | 'convert_engaged'
  | 'winback_cold'
  | 'reengage_dormant'
  | 'none';

export type CrmPlatform = 'ios' | 'android' | 'web';

export interface CrmUser {
  user_id: string;
  email: string;
  display_name: string | null;
  provider: string;
  language_code: string;
  created_at: string;
  last_accessed: string;
  onboarding_completed: boolean;
  subscription_count: number;
  first_purchased_at: string | null;
  product_id: string | null;
  platform: CrmPlatform | null;
  subscription_status: string | null;
  purchased_at: string | null;
  expires_at: string | null;
  cancelled_at: string | null;
  crm_status: CrmStatus;
  segment: CrmSegment;
  priority: number;
  /** From `crm.crm_user_activity`; null when that view had no row for the user. */
  meals_30d: number | null;
}

export type CrmSortField = 'priority' | 'created_at' | 'last_accessed' | 'purchased_at' | 'expires_at';

export interface CrmListParams {
  q: string;
  statuses: CrmStatus[];
  segments: CrmSegment[];
  platform: CrmPlatform | 'all';
  sort: CrmSortField;
  ascending: boolean;
  limit: number;
  offset: number;
}

export interface CrmListResponse {
  items: CrmUser[];
  total: number;
}

export interface CrmCounts {
  byStatus: Partial<Record<CrmStatus, number>>;
  bySegment: Partial<Record<CrmSegment, number>>;
  total: number;
}
