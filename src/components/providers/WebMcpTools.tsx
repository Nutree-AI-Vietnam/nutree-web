'use client';

import { useEffect } from 'react';
import { registerWebMcpTools } from '@/lib/agent-discovery/webmcp';

/**
 * Registers Nutree's WebMCP tools on page load when the browser exposes
 * `document.modelContext` (or legacy `navigator.modelContext`) and unregisters
 * them via AbortController on unmount.
 */
export function WebMcpTools() {
  useEffect(() => registerWebMcpTools(), []);
  return null;
}
