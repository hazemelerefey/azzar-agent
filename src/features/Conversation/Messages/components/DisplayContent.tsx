import { formatOutputText } from '@azzar/tools-core';
import { type MarkdownProps } from '@azzar/ui';
import { deserializeParts } from '@azzar/utils';
import { memo } from 'react';

import { LOADING_FLAT } from '@/const/message';
import MarkdownMessage from '@/features/Conversation/Markdown';
import { useUserStore } from '@/store/user';
import { userGeneralSettingsSelectors } from '@/store/user/selectors';

import { normalizeThinkTags, processWithArtifact } from '../../utils/markdown';
import ContentLoading from './ContentLoading';
import { RichContentRenderer } from './RichContentRenderer';

const DisplayContent = memo<{
  addIdOnDOM?: boolean;
  content: string;
  generating?: boolean;
  hasImages?: boolean;
  id: string;
  isMultimodal?: boolean;
  isToolCallGenerating?: boolean;
  markdownProps?: Omit<MarkdownProps, 'className' | 'style' | 'children'>;
  tempDisplayContent?: string;
}>(
  ({
    markdownProps,
    content,
    generating,
    isToolCallGenerating,
    hasImages,
    isMultimodal,
    tempDisplayContent,
    id,
  }) => {
    const outputFormatterEnabled = useUserStore(
      userGeneralSettingsSelectors.outputFormatterEnabled,
    );

    let displayContent = content;
    // Format final assistant messages at render time only, after the message is complete
    if (!generating && outputFormatterEnabled && displayContent) {
      try {
        displayContent = formatOutputText(displayContent);
      } catch (err) {
        console.error('[OutputFormatter] Render error, falling back to original content:', err);
        displayContent = content;
      }
    }

    const message = normalizeThinkTags(processWithArtifact(displayContent));
    if (isToolCallGenerating) return;

    if (content === LOADING_FLAT) return generating ? <ContentLoading id={id} /> : null;
    if (!content && !hasImages) return <ContentLoading id={id} />;

    const contentParts = isMultimodal ? deserializeParts(tempDisplayContent || content) : null;

    return contentParts ? (
      <RichContentRenderer parts={contentParts} />
    ) : (
      <MarkdownMessage {...markdownProps}>{message}</MarkdownMessage>
    );
  },
);

export default DisplayContent;
