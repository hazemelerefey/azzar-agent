import { Avatar, toast } from '@azzar/ui';
import { X } from 'lucide-react';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { BusinessModelModeConfig } from '@/business/client/hooks/useBusinessAgentMode';
import { useBusinessModelModeConfig } from '@/business/client/hooks/useBusinessAgentMode';
import type { HomeNewModelItem } from '@/business/client/hooks/useHomeNewModels';
import { useHomeNewModels } from '@/business/client/hooks/useHomeNewModels';
import { ModelIcon } from '@/components/AzzarIcons';
import { useResolvedHomeAgentId } from '@/features/Home/AgentSelect/useResolvedHomeAgentId';
import { HOME_NEW_MODELS_BANNER_ID } from '@/features/Home/NewModelShortcuts';
import { trackHomeModelShortcutClicked } from '@/features/Home/NewModelShortcuts/analytics';
import { getShortcutIconModelId } from '@/features/Home/NewModelShortcuts/getShortcutIconModelId';
import { useStarterModelDefaults } from '@/features/Home/NewModelShortcuts/useStarterModelDefaults';
import { useWorkspaceAwareNavigate } from '@/features/Workspace/useWorkspaceAwareNavigate';
import { usePermission } from '@/hooks/usePermission';
import { agentService } from '@/services/agent';
import { useAgentStore } from '@/store/agent';
import { agentByIdSelectors } from '@/store/agent/selectors';
import { useGlobalStore } from '@/store/global';
import { systemStatusSelectors } from '@/store/global/selectors';

/**
 * The approved AZZAR model strip (azzar-00-home, .ds-strip with quiet chips
 * and a trailing dismiss) driven by the app's REAL new-model logic: the same
 * hooks, click handler, analytics and dismiss persistence as the legacy
 * NewModelShortcuts (same HOME_NEW_MODELS_BANNER_ID, so a dismissal in either
 * surface sticks). Legacy NewModelShortcuts stays in the tree, unused by
 * Home. Visual-only deltas: the chips render inside .ds-strip and the loading
 * state is quiet placeholder chips instead of skeleton blocks.
 */

const getShortcutKey = (item: HomeNewModelItem) => `${item.type}:${item.model}`;
const getShortcutProvider = (item: HomeNewModelItem, fallbackProvider: string) =>
  item.provider ?? fallbackProvider;
const skeletonWidths = [96, 120, 104, 112];

const DsModelStrip = () => {
  const { t } = useTranslation('home');
  const navigate = useWorkspaceAwareNavigate();
  const { agentId: activeAgentId } = useResolvedHomeAgentId();
  const { allowed: canCreateContent } = usePermission('create_content');
  const updateAgentConfigById = useAgentStore((state) => state.updateAgentConfigById);
  const currentModel = useAgentStore((state) =>
    agentByIdSelectors.getAgentModelById(activeAgentId ?? '')(state),
  );
  const currentProvider = useAgentStore((state) =>
    agentByIdSelectors.getAgentModelProviderById(activeAgentId ?? '')(state),
  );
  const [switchingKey, setSwitchingKey] = useState<string | null>(null);
  const { defaultHomeNewModels, fallbackChatProvider } = useStarterModelDefaults();
  const { isLoading, items } = useHomeNewModels([...defaultHomeNewModels]);
  const applyBusinessModelModeConfig = useBusinessModelModeConfig();

  const dismissed = useGlobalStore(systemStatusSelectors.isBannerDismissed(HOME_NEW_MODELS_BANNER_ID));
  const updateSystemStatus = useGlobalStore((state) => state.updateSystemStatus);

  // Same click behavior as the legacy NewModelShortcuts.
  const handleClick = useCallback(
    async (item: HomeNewModelItem) => {
      if (!canCreateContent) return;

      const key = getShortcutKey(item);
      const selectedProvider =
        item.type === 'chat' ? getShortcutProvider(item, fallbackChatProvider) : item.provider;
      void trackHomeModelShortcutClicked({ item, provider: selectedProvider });

      if (item.type === 'video') {
        navigate(`/video?model=${item.model}`);
        return;
      }

      if (item.type === 'image') {
        navigate(`/image?model=${item.model}`);
        return;
      }

      if (!activeAgentId || switchingKey) return;

      setSwitchingKey(key);
      const provider = getShortcutProvider(item, fallbackChatProvider);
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
        setSwitchingKey(null);
      }
    },
    [
      activeAgentId,
      applyBusinessModelModeConfig,
      canCreateContent,
      currentModel,
      currentProvider,
      fallbackChatProvider,
      navigate,
      switchingKey,
      t,
      updateAgentConfigById,
    ],
  );

  const handleDismiss = useCallback(() => {
    const current = useGlobalStore.getState().status.dismissedBannerIds || [];
    if (current.includes(HOME_NEW_MODELS_BANNER_ID)) return;
    updateSystemStatus({ dismissedBannerIds: [...current, HOME_NEW_MODELS_BANNER_ID] });
  }, [updateSystemStatus]);

  if (dismissed || !canCreateContent || (!isLoading && items.length === 0)) return null;

  return (
    <div className="ds-strip" data-testid="home-new-model-banner">
      <span className="ds-badge">{t('starter.newLabel')}</span>
      {isLoading
        ? defaultHomeNewModels.map((item, index) => (
            <span
              aria-hidden="true"
              className="ds-chip ds-chip--quiet"
              key={getShortcutKey(item)}
              style={{ opacity: 0.35, pointerEvents: 'none', width: skeletonWidths[index] ?? 104 }}
            />
          ))
        : items.map((item) => {
            const key = getShortcutKey(item);
            const provider =
              item.type === 'chat' ? getShortcutProvider(item, fallbackChatProvider) : undefined;
            const isCurrent =
              item.type === 'chat' && item.model === currentModel && provider === currentProvider;
            const isSwitching = switchingKey === key;

            return (
              <button
                aria-busy={isSwitching}
                aria-pressed={item.type === 'chat' ? isCurrent : undefined}
                className="ds-chip ds-chip--quiet"
                disabled={!!switchingKey && !isSwitching}
                key={key}
                style={isSwitching ? { opacity: 0.6 } : undefined}
                type="button"
                onClick={() => handleClick(item)}
              >
                {item.iconUrl ? (
                  <Avatar alt={''} avatar={item.iconUrl} size={16} />
                ) : (
                  <ModelIcon model={getShortcutIconModelId(item)} size={16} />
                )}
                {item.title}
              </button>
            );
          })}
      <button
        aria-label={t('homePromoBanner.dismiss')}
        className="ds-icon-btn"
        title={t('homePromoBanner.dismiss')}
        type="button"
        onClick={handleDismiss}
      >
        <X size={15} />
      </button>
    </div>
  );
};

export default DsModelStrip;
