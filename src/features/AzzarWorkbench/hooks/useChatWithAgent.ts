import { useState } from 'react';
import { useNavigate } from 'react-router';

import { missionService } from '@/services/mission';
import { useAgentStore } from '@/store/agent';
import { agentSelectors } from '@/store/agent/selectors';

export const useChatWithAgent = () => {
  const navigate = useNavigate();
  const [loadingAgent, setLoadingAgent] = useState<string | null>(null);

  const chatWithAgent = async (templateId: string) => {
    const isCao = templateId === 'cao' || templateId === 'ind-chief-of-staff';
    if (isCao) {
      // Azzar AI (inbox) is the sole orchestrator of the entire platform
      navigate('/agent/inbox');
      return;
    }

    const targetSlug = `azzar-${templateId}`;

    setLoadingAgent(templateId);
    try {
      // 1. Try to ensure the agent exists on the server
      const res = await missionService.ensureAgent(templateId);
      if (res?.agentId) {
        navigate(`/agent/${res.agentId}`);
        return;
      }
    } catch {
      // Fallback: check client store for existing agent with this slug
      const slugAgentId = agentSelectors.getAgentIdBySlug(targetSlug)(useAgentStore.getState());
      if (slugAgentId) {
        navigate(`/agent/${slugAgentId}`);
        return;
      }

      // Navigate by slug directly (AgentIdSync will resolve)
      navigate(`/agent/${targetSlug}`);
    } finally {
      setLoadingAgent(null);
    }
  };

  return {
    chatWithAgent,
    loadingAgent,
  };
};
