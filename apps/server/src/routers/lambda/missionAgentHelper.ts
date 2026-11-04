import { AZZAR_IDENTITY_BLOCK } from '@azzar/builtin-agents';
import { and, eq, sql } from 'drizzle-orm';

import { AgentModel } from '@/database/models/agent';
import { agents } from '@/database/schemas/agent';
import { getAgentTemplate } from '@/features/AzzarWorkbench/catalog';
import { buildSystemRole } from '@/features/AzzarWorkbench/catalog/agentDefinition';
import { defaultRuleSet } from '@/features/AzzarWorkbench/domain/rules';

export { AZZAR_IDENTITY_BLOCK };

export const NODE_META: Record<
  string,
  {
    agentId: string;
    kind: 'plan' | 'work' | 'check' | 'approval' | 'report';
    parentId: string | null;
    title: { ar: string; en: string };
  }
> = {
  N1: {
    agentId: 'marketing-research',
    kind: 'work',
    parentId: null,
    title: { ar: 'N1 · بحث السوق والمنافسين (Research)', en: 'N1 · Market & Competitor Research' },
  },
  N2: {
    agentId: 'marketing-brand',
    kind: 'work',
    parentId: null,
    title: { ar: 'N2 · تدقيق الهوية التجارية (Brand Audit)', en: 'N2 · Brand & Voice Audit' },
  },
  N3: {
    agentId: 'marketing-campaigns',
    kind: 'work',
    parentId: 'N1',
    title: {
      ar: 'N3 · مسودة الحملة الإعلانية بالعامية المصرية',
      en: 'N3 · Campaign Draft (Egyptian Arabic + EN)',
    },
  },
  N4: {
    agentId: 'marketing-leads',
    kind: 'work',
    parentId: 'N3',
    title: {
      ar: 'N4 · قائمة العملاء المحتملين التجريبية (SAMPLE)',
      en: 'N4 · Sample Leads List (SAMPLE)',
    },
  },
  N5: {
    agentId: 'marketing-manager',
    kind: 'check',
    parentId: 'N4',
    title: {
      ar: 'N5 · فحص حواجز الأمان ومراجعة مدير التسويق',
      en: 'N5 · Deterministic Guardrail & Manager Check',
    },
  },
  N6: {
    agentId: 'marketing-manager',
    kind: 'approval',
    parentId: 'N5',
    title: {
      ar: 'N6 · بوابة موافقة الإنسان (Approval Gate)',
      en: 'N6 · Human Approval Gate (Single-Consume)',
    },
  },
  N7: {
    agentId: 'marketing-manager',
    kind: 'report',
    parentId: 'N6',
    title: {
      ar: 'N7 · كتابة الموجز النهائي وإيصال التحقق',
      en: 'N7 · Final Brief Artifact & Verification Receipt',
    },
  },
};

interface ProvisionParams {
  serverDB: any;
  templateId: string;
  userId?: string | null;
}

export async function ensureWorkbenchAgent({
  serverDB,
  templateId,
  userId,
}: ProvisionParams): Promise<{ agentId: string; slug: string }> {
  const isCao = templateId === 'cao' || templateId === 'ind-chief-of-staff';
  if (isCao) {
    const inboxAgent = await serverDB
      .select({ id: agents.id, slug: agents.slug, title: agents.title })
      .from(agents)
      .where(and(eq(agents.slug, 'inbox'), userId ? eq(agents.userId, userId) : sql`true`))
      .limit(1);

    if (inboxAgent[0]) {
      return { agentId: inboxAgent[0].id, slug: 'inbox' };
    }

    const anyInbox = await serverDB
      .select({ id: agents.id, slug: agents.slug, title: agents.title })
      .from(agents)
      .where(eq(agents.slug, 'inbox'))
      .limit(1);

    if (anyInbox[0]) {
      return { agentId: anyInbox[0].id, slug: 'inbox' };
    }
  }

  const slug = `azzar-${templateId}`;

  const existing = await serverDB
    .select({ id: agents.id, slug: agents.slug, title: agents.title })
    .from(agents)
    .where(and(eq(agents.slug, slug), userId ? eq(agents.userId, userId) : sql`true`))
    .limit(1);

  if (existing[0]) {
    return { agentId: existing[0].id, slug };
  }

  const tpl = getAgentTemplate(templateId);
  const title = tpl?.name.en ?? templateId;
  const description = tpl?.summary.en ?? `Specialist agent for ${templateId}`;
  const avatar = tpl?.departmentId
    ? `/azzar/avatars/dark/03-marketing-dark.svg`
    : `/azzar/avatars/dark/00-azzar-orchestrator-dark.svg`;
  let systemRole = `You are ${title} inside AZZAR.`;
  const tags = [tpl?.kind ?? 'agent', 'azzar-template'];

  if (tpl) {
    try {
      const agentCtx = {
        arabicDialect: 'Egyptian Arabic default (اللهجة المصرية)',
        brandVoice: 'Natural, professional, and outcome-oriented',
        companyName: 'AZZAR Enterprise',
        departmentContext: `${tpl.departmentId || 'Company'} context`,
        departmentName: tpl.departmentId || 'Company',
        rules: defaultRuleSet(),
      };
      systemRole = buildSystemRole(tpl, agentCtx);
    } catch {
      systemRole = `You are ${tpl.name.en} (${tpl.name.ar}) inside AZZAR. Role: ${tpl.role.en}.`;
    }
  }

  const agentModel = new AgentModel(serverDB, userId);
  const agent = await agentModel.create({
    avatar,
    description,
    slug,
    systemRole,
    tags,
    title,
  });

  return { agentId: agent.id, slug };
}

export async function autoProvisionAgentOnInstall({
  serverDB,
  template,
  userId,
}: {
  serverDB: any;
  template: any;
  userId?: string | null;
}) {
  try {
    const slug = `azzar-${template.id}`;
    const existing = await serverDB
      .select({ id: agents.id })
      .from(agents)
      .where(and(eq(agents.slug, slug), userId ? eq(agents.userId, userId) : sql`true`))
      .limit(1);

    if (!existing[0]) {
      let systemRole = `You are ${template.name.en} inside AZZAR.`;
      try {
        const agentCtx = {
          arabicDialect: 'Egyptian Arabic default (اللهجة المصرية)',
          brandVoice: 'Natural, professional, and outcome-oriented',
          companyName: 'AZZAR Enterprise',
          departmentContext: `${template.departmentId || 'Company'} context`,
          departmentName: template.departmentId || 'Company',
          rules: defaultRuleSet(),
        };
        systemRole = buildSystemRole(template, agentCtx);
      } catch {}

      const agentModel = new AgentModel(serverDB, userId);
      await agentModel.create({
        avatar: template.departmentId
          ? `/azzar/avatars/dark/03-marketing-dark.svg`
          : `/azzar/avatars/dark/00-azzar-orchestrator-dark.svg`,
        description: template.summary.en,
        slug,
        systemRole,
        tags: [template.kind, 'azzar-template'],
        title: template.name.en,
      });
    }
  } catch (err) {
    if (process.env.NODE_ENV !== 'test') {
      console.warn('Auto-provisioning agent row during install skipped:', err);
    }
  }
}
