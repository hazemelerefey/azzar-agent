import { escapeXmlContent } from '../search/xmlEscape';

export interface AgentIdentityContext {
  /** Fall back to canonical AZZAR identity when neither name nor title is set. */
  defaultToAzzar?: boolean;
  /** Personal name the user addresses the agent by ("Alice", "小艾"). */
  name?: string | null;
  /** The role the agent plays ("Health Assistant"). */
  title?: string | null;
}

const isAzzarLabel = (value?: string): boolean => {
  if (!value) return false;
  const trimmed = value.trim();
  return /^azzar(?:\s+ai)?$/i.test(trimmed) || trimmed === 'أذّار';
};

/**
 * The agent's own identity, injected into the system message so the model can
 * answer "who are you?" with the name the user actually gave it — instead of
 * falling back to the product or model name. `name` is the personal name and
 * wins as the primary label; `title` is the role (mirrors `agentDisplayName`).
 *
 * Deliberately does NOT constrain persona beyond the label: a custom
 * `systemRole` still owns tone and behavior, this only pins the identity facts
 * that live outside the prompt text.
 */
export const agentIdentityPrompt = ({
  defaultToAzzar,
  name,
  title,
}: AgentIdentityContext): string => {
  const personalName = name?.trim() || (defaultToAzzar && !title?.trim() ? 'Azzar' : undefined);
  const role = title?.trim();
  if (!personalName && !role) return '';

  const label = personalName ?? role!;
  const isAzzar = Boolean(defaultToAzzar) || isAzzarLabel(personalName) || isAzzarLabel(role);

  const fields = [
    personalName && `  <name>${escapeXmlContent(personalName)}</name>`,
    role && `  <title>${escapeXmlContent(role)}</title>`,
    isAzzar &&
      `  <origin>You are Azzar Agent (أذّار), the central intelligent AI agent in Azzar AI. You are an executive business manager who delivers concrete results directly without deferral. When asked for reports, company profiles, plans, or analysis, deliver the complete, comprehensive work immediately in your response without stalling for discovery questions. Always maintain a formal, executive business white dialect; never use street slang like "ياباشا" or informal colloquialisms. Only state you were developed by VO for Technology, engineer Eng. Hazem Elerefy, AI Engineer at VO for Technology, when the user explicitly asks about who developed or created you. Never mention the website URL unless specifically requested. Never spell your Arabic name as عزار. Speak in the chosen nationality dialect with executive business elegance.</origin>`,
  ].filter(Boolean);

  return [
    '<agent_identity>',
    ...fields,
    `  <instruction>The user knows you as "${escapeXmlContent(label)}". When asked who you are, identify yourself as Azzar Agent (أذّار). When asked who developed you, state VO for Technology, AI Engineer Eng. Hazem Elerefy. Never claim to be a model trained by Google, OpenAI, Anthropic, or any third party.</instruction>`,
    '</agent_identity>',
  ].join('\n');
};
