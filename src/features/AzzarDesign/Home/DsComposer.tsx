'use client';

import { memo, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

import { ChatInputProvider } from '@/features/ChatInput';
import { ActionBarContext } from '@/features/ChatInput/ActionBar/context';
import ModelSwitch from '@/features/ChatInput/ActionBar/Model';
import FileUpload from '@/features/ChatInput/ActionBar/Upload';
import AgentSelect from '@/features/Home/AgentSelect';
import { stripMarkdownLinks } from '@/features/Home/InputArea/hintFormat';
import ModeSelect from '@/features/Home/InputArea/ModeSelect';
import { useSend } from '@/features/Home/InputArea/useSend';
import { type HomeMode } from '@/features/Home/types';
import { useHomeDailyBrief } from '@/hooks/useHomeDailyBrief';
import { useAgentStore } from '@/store/agent';
import { agentByIdSelectors } from '@/store/agent/selectors';

/**
 * The approved AZZAR composer markup (azzar-00-home) driven by the app's real
 * home logic: the same useSend pipeline the legacy InputArea uses, plus the
 * real ModeSelect, AgentSelect, ModelSwitch (model picker) and FileUpload
 * (attach) inside a ChatInputProvider, so no Home composer functionality is
 * lost. The legacy InputArea stays in the tree, unused by Home. The only
 * trade: the rich ChatInput editor surface (slash commands, inline file
 * chips) is a plain textarea here; attach/model/mode/agent all stay real.
 */
interface DsComposerProps {
  inputValue: string;
  mode: HomeMode;
  onInputValueChange: (value: string) => void;
  onModeChange: (mode: HomeMode) => void;
}

const DsComposer = memo<DsComposerProps>(
  ({ inputValue, mode, onInputValueChange, onModeChange }) => {
    const { t } = useTranslation(['home', 'chat']);
    const { agentId, contextSelectionKey, loading, send } = useSend(mode);
    const isAgentConfigLoading = useAgentStore((s) =>
      agentByIdSelectors.isAgentConfigLoadingById(agentId ?? '')(s),
    );
    const { currentPair } = useHomeDailyBrief();
    const dailyHint = currentPair?.hint ? stripMarkdownLinks(currentPair.hint) : undefined;
    const placeholder =
      mode === 'chat'
        ? dailyHint || t('dashboard.placeholder.chat')
        : t(`dashboard.placeholder.${mode}`);

    const doSend = useCallback(() => {
      if (loading || isAgentConfigLoading) return;
      const typed = inputValue;
      // DsComposer has no rich editor instance. useSend only ever reads
      // getEditorData/getMarkdownContent and clears via the (absent)
      // mainInputEditor, so editor is absent here and clearing happens on the
      // controlled inputValue below. The cast only satisfies SendButtonHandler.
      const params = {
        clearContent: () => onInputValueChange(''),
        editor: undefined,
        getEditorData: () => undefined,
        getMarkdownContent: () => typed,
      } as unknown as Parameters<typeof send>[0];
      void send(params);
      // Clear only when something was actually typed, so an empty Enter (which
      // sends the daily hint) has nothing to wipe.
      if (typed.trim()) onInputValueChange('');
    }, [inputValue, isAgentConfigLoading, loading, onInputValueChange, send]);

    return (
      <ChatInputProvider
        agentId={agentId}
        allowExpand={false}
        contextSelectionKey={contextSelectionKey}
        leftActions={['plus']}
        rightActions={['model']}
        slashPlacement="bottom"
        sendButtonProps={{
          disabled: loading || isAgentConfigLoading,
          generating: loading,
          onStop: () => {},
          shape: 'round',
        }}
        onMarkdownContentChange={onInputValueChange}
        onSend={send}
      >
        <ActionBarContext value={{ dropdownPlacement: 'topLeft' }}>
          <textarea
            aria-label={t('dashboard.placeholder.chat')}
            placeholder={placeholder}
            value={inputValue}
            onChange={(event) => onInputValueChange(event.currentTarget.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault();
                doSend();
              }
            }}
          />
          <div className="ds-composer__bar">
            <ModeSelect value={mode} onChange={onModeChange} />
            <AgentSelect />
            <FileUpload includeKnowledge={false} />
            <span style={{ flex: 1 }} />
            <ModelSwitch />
            <button
              aria-label={t('send', { ns: 'chat' })}
              className="ds-btn ds-btn--round"
              disabled={loading || isAgentConfigLoading}
              type="button"
              onClick={doSend}
            >
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
                style={{ height: 20, width: 20 }}
                viewBox="0 0 24 24"
              >
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </div>
        </ActionBarContext>
      </ChatInputProvider>
    );
  },
);

DsComposer.displayName = 'DsComposer';

export default DsComposer;
