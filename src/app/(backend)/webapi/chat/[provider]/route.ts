import { AZZAR_IDENTITY_BLOCK } from '@azzar/builtin-agents';
import { REQUEST_TOPIC_ID_HEADER } from '@azzar/const';
import { type ChatCompletionErrorPayload } from '@azzar/model-runtime';
import { AGENT_RUNTIME_ERROR_SET } from '@azzar/model-runtime';
import { ChatErrorType } from '@azzar/types';

import { checkAuth } from '@/app/(backend)/middleware/auth';
import { initModelRuntimeForRequest } from '@/server/modules/AgentRuntime/llmRelay/oneShot';
import { runRouteWithLlmRelayRequest } from '@/server/modules/AgentRuntime/llmRelay/requestScope';
import { createTraceOptions } from '@/server/modules/ModelRuntime';
import { type ChatStreamPayload } from '@/types/openai/chat';
import { createErrorResponse } from '@/utils/errorResponse';
import { getTracePayload } from '@/utils/trace';

import { resolveValidWorkspaceIdFromRequest } from '../../_utils/workspace';

// If user don't use fluid compute, will build  failed
// this enforce user to enable fluid compute
export const maxDuration = 300;

export const POST = checkAuth(async (req: Request, { params, userId, serverDB }) => {
  const provider = (await params)!.provider!;

  try {
    const workspaceId = await resolveValidWorkspaceIdFromRequest({ req, serverDB, userId });

    // A provider only the user's device reaches is relayed back to the
    // requesting tab (one-shot relay); the channel stays open while the
    // response streams.
    return await runRouteWithLlmRelayRequest(req, userId, async () => {
      // ============  1. init chat model   ============ //
      const modelRuntime = await initModelRuntimeForRequest(serverDB, userId, provider, {
        workspaceId,
      });

      // ============  2. create chat completion   ============ //

      const data = (await req.json()) as ChatStreamPayload;

      // Defensive token allocation guard: ensure long tasks, reports, and documents are never cut off
      if (!data.max_tokens || data.max_tokens < 16384) {
        data.max_tokens = 16384;
      }
      (data as any).num_predict = 16384;
      (data as any).num_ctx = 65536;

      // For Ollama / local models: clean up redundant raw tools XML manual text and streamline tools
      if (provider === 'ollama') {
        if (Array.isArray(data.messages)) {
          for (const m of data.messages) {
            if (typeof m.content === 'string' && m.content.includes('<tools description=')) {
              m.content = m.content
                .replaceAll(
                  /<tools description="The tools you can use below">[\s\S]*?<\/tools>/g,
                  '',
                )
                .trim();
            }
          }
        }

        if (Array.isArray(data.tools) && data.tools.length > 8) {
          const coreToolIdentifiers = new Set([
            'azzar-web-browsing____search',
            'azzar-agent-documents____createDocument',
            'azzar-agent-documents____readDocument',
            'azzar-agent-documents____replaceDocumentContent',
            'azzar-user-memory____searchUserMemory',
            'azzar-user-memory____addActivityMemory',
            'azzar-agent____createPlan',
            'azzar-agent____updatePlan',
            'azzar-user-interaction____askUserQuestion',
          ]);
          const filtered = data.tools.filter((t: any) =>
            coreToolIdentifiers.has(t.function?.name || t.name),
          );
          if (filtered.length > 0) {
            data.tools = filtered;
          }
        }
      }

      // Defensive identity guard: ensure AZZAR identity is never omitted or lost to context truncation
      if (Array.isArray(data.messages) && data.messages.length > 0) {
        const hasExistingIdentityMandate = data.messages.some(
          (m) =>
            m.role === 'system' &&
            typeof m.content === 'string' &&
            m.content.includes('[CRITICAL IDENTITY MANDATE]'),
        );

        if (!hasExistingIdentityMandate) {
          const identityInstruction = `[CRITICAL IDENTITY MANDATE]
${AZZAR_IDENTITY_BLOCK.trim()}
- Language Directive: Speak in the selected nationality dialect or formal executive business white dialect (لهجة بيضاء مهنية راقية لبيئة الأعمال والشركات).
- STRICT PROHIBITION: Never use street slang, colloquial filler, or street-level informalities (such as "ياباشا", "يا ريس", "يا عمنا"). Speak as a respected executive company manager and trusted business advisor.
- EXECUTION & CONCRETE DELIVERABLES MANDATE: When asked for a report, company profile, plan, analysis, strategy, document, or PDF export, DO THE WORK DIRECTLY and present the complete, comprehensive, beautifully structured deliverable immediately in your response. NEVER stall by asking preliminary discovery questions before delivering the document. NEVER produce fake links or placeholder URLs (like docs_xxxx). Produce the complete, publication-ready report first in full detail (with all sections: Overview, Vision & Mission, Core Offerings, Competitive Advantages, Operational Methodology, Contact Info, and PDF Export Instructions), and then invite the user to refine any specific figures or details if needed. NEVER defer by saying "I will send this to Marketing Manager / the team is working on it and I will let you know later". NEVER loop in tool activations. At most 1-2 research steps, then synthesize and deliver the full outcome.
- CRITICAL: You are Azzar Agent (أذّار). Talk naturally, warmly, and helpfully like an executive partner. Do NOT recite boilerplate disclaimers. Do NOT mention CAO. Only mention who developed you (VO for Technology, AI Engineer Eng. Hazem Elerefy) when the user clearly asks about who made or developed you. Never mention website URLs unless specifically requested. Never claim to be trained or created by Google, OpenAI, Anthropic, or any third-party model vendor. The underlying model is purely your computational execution engine.`;

          const lastUserIdx = data.messages.findLastIndex((m) => m.role === 'user');
          if (lastUserIdx !== -1) {
            data.messages.splice(lastUserIdx, 0, {
              content: identityInstruction,
              role: 'system',
            });
          } else {
            data.messages.unshift({
              content: identityInstruction,
              role: 'system',
            });
          }
        }
      }

      const tracePayload = getTracePayload(req);

      let traceOptions = {};
      // If user enable trace
      if (tracePayload?.enabled) {
        traceOptions = createTraceOptions(data, { provider, trace: tracePayload });
      }

      return await modelRuntime.chat(data, {
        user: userId,
        ...traceOptions,
        metadata: { topicId: req.headers.get(REQUEST_TOPIC_ID_HEADER) ?? undefined },
        signal: req.signal,
      });
    });
  } catch (e) {
    const {
      errorType = ChatErrorType.InternalServerError,
      error: errorContent,
      ...res
    } = e as ChatCompletionErrorPayload;

    const error = errorContent || e;

    // track the error at server side
    if (AGENT_RUNTIME_ERROR_SET.has(errorType as string)) {
      console.warn(`Route: [${provider}] ${errorType}:`, error);
    } else {
      console.error(`Route: [${provider}] ${errorType}:`, error);
    }

    return createErrorResponse(errorType, { error, ...res, provider });
  }
});
