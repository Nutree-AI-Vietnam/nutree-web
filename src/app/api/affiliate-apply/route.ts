import { NextResponse } from 'next/server';
import { handleAffiliateApplyRequest } from '@/lib/affiliate-apply';

export async function POST(request: Request) {
  const result = await handleAffiliateApplyRequest(request);
  return NextResponse.json(result.body, { status: result.status });
}
