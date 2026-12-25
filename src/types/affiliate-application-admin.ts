export interface AffiliateApplicationAdmin {
  id: string;
  created_at: string | null;
  name: string;
  email: string;
  platform: string;
  channel_url: string;
  market: string;
  locale: string;
  note: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
  user_agent: string | null;
  status: string;
}

export interface AffiliateApplicationListResponse {
  items: AffiliateApplicationAdmin[];
  total: number;
  limit: number;
  offset: number;
}
