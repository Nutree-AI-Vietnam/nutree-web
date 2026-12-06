import { NextResponse } from 'next/server';
import { AGENT_SKILLS, findAgentSkill } from '@/lib/agent-discovery/agent-skills';
import { PUBLIC_CORS_HEADERS } from '@/lib/agent-discovery/constants';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return AGENT_SKILLS.map((skill) => ({ skill: skill.name }));
}

export async function GET(_request: Request, context: { params: Promise<{ skill: string }> }) {
  const { skill: skillName } = await context.params;
  const skill = findAgentSkill(skillName);
  if (!skill) {
    return new NextResponse('Skill not found', { status: 404 });
  }

  return new NextResponse(skill.content, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      ...PUBLIC_CORS_HEADERS,
    },
  });
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: PUBLIC_CORS_HEADERS });
}
