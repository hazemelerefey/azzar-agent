import { toast } from '@azzar/ui';
import type { ReactNode } from 'react';
import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { BusinessModelModeConfig } from '@/business/client/hooks/useBusinessAgentMode';
import { useBusinessModelModeConfig } from '@/business/client/hooks/useBusinessAgentMode';
import { useHomeNewModels } from '@/business/client/hooks/useHomeNewModels';
import { ChatInputProvider } from '@/features/ChatInput/ChatInputProvider';
import { useResolvedHomeAgentId } from '@/features/Home/AgentSelect/useResolvedHomeAgentId';
import { useSend } from '@/features/Home/InputArea/useSend';
import { HOME_NEW_MODELS_BANNER_ID } from '@/features/Home/NewModelShortcuts';
import { trackHomeModelShortcutClicked } from '@/features/Home/NewModelShortcuts/analytics';
import { useStarterModelDefaults } from '@/features/Home/NewModelShortcuts/useStarterModelDefaults';
import type { HomeMode } from '@/features/Home/types';
import { useWorkspaceAwareNavigate } from '@/features/Workspace/useWorkspaceAwareNavigate';
import { usePermission } from '@/hooks/usePermission';
import { agentService } from '@/services/agent';
import { useAgentStore } from '@/store/agent';
import { agentByIdSelectors } from '@/store/agent/selectors';
import { useGlobalStore } from '@/store/global';
import { systemStatusSelectors } from '@/store/global/selectors';

/**
 * Real behavior for the verbatim AZZAR Home port, isolated here so the
 * approved markup carries no app-component substitutions. ChatInputProvider
 * renders no DOM, so wrapping does not change the page structure. The design
 * harness aliases this whole module to a light stub.
 */

export const HomeRuntimeProvider = ({ children }: { children: ReactNode }) => (
  <ChatInputProvider>{children}</ChatInputProvider>
);

export interface HomeActions {
  attach: (kind: 'file' | 'image' | 'link') => void;
  attachWired: boolean;
  dismissStrip: () => void;
  loading: boolean;
  send: (text: string) => void;
  stripDismissed: boolean;
  switchModelByTitle: (title: string) => Promise<void>;
}

const useHomeActionsInner = (mode: HomeMode): HomeActions => {
  const { t } = useTranslation('home');
  const navigate = useWorkspaceAwareNavigate();
  const { send: realSend, loading } = useSend(mode);

  const { agentId: activeAgentId } = useResolvedHomeAgentId();
  const { allowed: canCreateContent } = usePermission('create_content');
  const updateAgentConfigById = useAgentStore((state) => state.updateAgentConfigById);
  const currentModel = useAgentStore((state) =>
    agentByIdSelectors.getAgentModelById(activeAgentId ?? '')(state),
  );
  const currentProvider = useAgentStore((state) =>
    agentByIdSelectors.getAgentModelProviderById(activeAgentId ?? '')(state),
  );
  const [switching, setSwitching] = useState(false);
  const { defaultHomeNewModels, fallbackChatProvider } = useStarterModelDefaults();
  const { items } = useHomeNewModels([...defaultHomeNewModels]);
  const applyBusinessModelModeConfig = useBusinessModelModeConfig();

  const stripDismissed = useGlobalStore(
    systemStatusSelectors.isBannerDismissed(HOME_NEW_MODELS_BANNER_ID),
  );
  const updateSystemStatus = useGlobalStore((state) => state.updateSystemStatus);

  // Same send pipeline as the legacy home composer.
  const send = useCallback(
    (text: string) => {
      const markdown = text;
      if (!markdown.trim()) return;
      realSend({
        clearContent: () => undefined,
        editor: undefined,
        getEditorData: () => undefined,
        getMarkdownContent: () => markdown,
      } as unknown as Parameters<typeof realSend>[0]);
    },
    [realSend],
  );

  // Same model-switch behavior as the legacy NewModelShortcuts, keyed by the
  // chip title the approved markup carries.
  const switchModelByTitle = useCallback(
    async (title: string) => {
      if (!canCreateContent || switching) return;
      const item = items.find((candidate) => candidate.title === title);
      if (!item) return;

      const provider =
        item.type === 'chat' ? (item.provider ?? fallbackChatProvider) : item.provider;
      void trackHomeModelShortcutClicked({ item, provider });

      if (item.type === 'video') {
        navigate(`/video?model=${item.model}`);
        return;
      }
      if (item.type === 'image') {
        navigate(`/image?model=${item.model}`);
        return;
      }
      if (!activeAgentId) return;

      setSwitching(true);
      try {
        // Hydrate before the optimistic write so updating the selected model
        // cannot drop fields the Home surface has not loaded yet.
        let agentState = useAgentStore.getState();
        if (!agentState.agentMap[activeAgentId]) {
          const config = await agentService.getAgentConfigById(activeAgentId);
          if (config) agentState.internal_dispatchAgentMap(activeAgentId, config);
          agentState = useAgentStore.getState();
        }

        const nextConfig: BusinessModelModeConfig = applyBusinessModelModeConfig({
          model: item.model,
          provider,
        });
        const shouldUpdateAgentMode =
          nextConfig.chatConfig?.enableAgentMode === false &&
          agentByIdSelectors.getAgentEnableModeById(activeAgentId)(agentState);

        if (currentModel === item.model && currentProvider === provider && !shouldUpdateAgentMode) {
          toast.info(t('starter.modelInUse', { name: item.title }));
          return;
        }

        try {
          await updateAgentConfigById(activeAgentId, nextConfig, { rethrow: true });
          toast.success(t('starter.modelSwitched', { name: item.title }));
        } catch {
          // The agent store reports persistence failures at the action boundary.
        }
      } finally {
        setSwitching(false);
      }
    },
    [
      activeAgentId,
      applyBusinessModelModeConfig,
      canCreateContent,
      currentModel,
      currentProvider,
      fallbackChatProvider,
      items,
      navigate,
      switching,
      t,
      updateAgentConfigById,
    ],
  );

  const dismissStrip = useCallback(() => {
    const current = useGlobalStore.getState().status.dismissedBannerIds || [];
    if (current.includes(HOME_NEW_MODELS_BANNER_ID)) return;
    updateSystemStatus({ dismissedBannerIds: [...current, HOME_NEW_MODELS_BANNER_ID] });
  }, [updateSystemStatus]);

  // Attach: the real upload entry points live inside the legacy ActionBar
  // FileUpload component, which renders its own trigger. Wiring those entry
  // points onto the approved menu items without substituting the trigger is
  // the one behavior piece still open; reported to Main.
  const attach = useCallback((_kind: 'file' | 'image' | 'link') => undefined, []);

  return useMemo(
    () => ({
      attach,
      attachWired: false,
      dismissStrip,
      loading,
      send,
      stripDismissed,
      switchModelByTitle,
    }),
    [attach, dismissStrip, loading, send, stripDismissed, switchModelByTitle],
  );
};

export const useHomeActions = (mode: HomeMode): HomeActions => useHomeActionsInner(mode);
