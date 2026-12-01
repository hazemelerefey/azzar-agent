'use client';

import { directionForBlock } from '@azzar/tools-core';
import { type MarkdownProps } from '@azzar/ui';
import { type ReactNode, useMemo, useState } from 'react';

import { HtmlPreviewDrawer } from '@/components/HtmlPreview';
import { useUserStore } from '@/store/user';
import { userGeneralSettingsSelectors } from '@/store/user/selectors';

import { type MarkdownElement, markdownElements } from '../Markdown/plugins';

const extractNodeText = (children: any): string => {
  if (typeof children === 'string') return children;
  if (typeof children === 'number') return String(children);
  if (!children) return '';
  if (Array.isArray(children)) return children.map(extractNodeText).join('');
  if (children.props?.children) return extractNodeText(children.props.children);
  return '';
};

const resolveBlockDirection = (children: any): 'rtl' | 'ltr' | undefined => {
  try {
    const text = extractNodeText(children);
    if (!text) return undefined;
    const dir = directionForBlock(text);
    return dir !== 'neutral' ? dir : undefined;
  } catch {
    return undefined;
  }
};

// Honor each plugin's declared `scope`: this hook renders assistant / grouped
// messages, so user-only constructs (skill, tool, action, mention, …) must not
// be parsed here — otherwise a `<skill … />` the model happens to echo back
// would render as an interactive chip. Mirrors the `scope !== 'assistant'`
// filter on the user-message hook.
const assistantMarkdownElements = markdownElements.filter((s) => s.scope !== 'user');

const rehypePlugins = assistantMarkdownElements
  .map((element: MarkdownElement) => element.rehypePlugin)
  .filter(Boolean);
const remarkPlugins = assistantMarkdownElements
  .map((element: MarkdownElement) => element.remarkPlugin)
  .filter(Boolean);

interface UseChatMarkdownOptions {
  citations?: MarkdownProps['citations'];
  enableStream?: boolean;
  id: string;
  isGenerating: boolean;
}

export const useChatMarkdown = ({
  id,
  isGenerating,
  citations,
  enableStream = true,
}: UseChatMarkdownOptions): {
  drawer: ReactNode;
  markdownProps: Partial<MarkdownProps>;
} => {
  const { transitionMode } = useUserStore(userGeneralSettingsSelectors.config);
  const outputFormatterEnabled = useUserStore(userGeneralSettingsSelectors.outputFormatterEnabled);
  const animated = enableStream && transitionMode === 'fadeIn' && isGenerating;

  const [drawerContent, setDrawerContent] = useState<string | null>(null);

  const blockComponents = useMemo(() => {
    if (!outputFormatterEnabled) return {};

    const createBlockComponent = (
      Tag: 'blockquote' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'li' | 'p',
    ) => {
      return ({ _node, style, children, className, ...props }: any) => {
        if (Tag === 'p') {
          const skipWrapperTags = ['img', 'video'];
          if (
            typeof children === 'object' &&
            skipWrapperTags.includes(children?.props?.node?.tagName)
          ) {
            return children;
          }
        }
        const dir = resolveBlockDirection(children);
        const ComponentTag = Tag as any;
        return (
          <ComponentTag className={className} dir={dir} style={style} {...props}>
            {children}
          </ComponentTag>
        );
      };
    };

    return {
      blockquote: createBlockComponent('blockquote'),
      h1: createBlockComponent('h1'),
      h2: createBlockComponent('h2'),
      h3: createBlockComponent('h3'),
      h4: createBlockComponent('h4'),
      h5: createBlockComponent('h5'),
      h6: createBlockComponent('h6'),
      li: createBlockComponent('li'),
      p: createBlockComponent('p'),
    };
  }, [outputFormatterEnabled]);

  const components: any = useMemo(
    () => ({
      ...blockComponents,
      ...Object.fromEntries(
        markdownElements.map((element: MarkdownElement) => {
          const Component = element.Component;
          return [element.tag, (props: any) => <Component {...props} id={id} />];
        }),
      ),
    }),
    [blockComponents, id],
  );

  const markdownProps = useMemo(
    () =>
      ({
        animated,
        citations,
        componentProps: {
          html: {
            onExpand: (content: string) => setDrawerContent(content),
          },
        },
        components,
        enableCustomFootnotes: true,
        // @deprecated Inline HTML preview and streaming are superseded by Canvas; kept for existing messages.
        enableHtmlPreview: true,
        enableStream,
        rehypePlugins,
        remarkPlugins,
        showFootnotes: !citations?.length || citations.every((item) => item.title !== item.url),
      }) satisfies Partial<MarkdownProps>,
    [animated, citations, components, enableStream],
  );

  const drawer = useMemo(
    () =>
      drawerContent ? (
        <HtmlPreviewDrawer
          content={drawerContent}
          open={!!drawerContent}
          onClose={() => setDrawerContent(null)}
        />
      ) : null,
    [drawerContent],
  );

  return useMemo(() => ({ drawer, markdownProps }), [drawer, markdownProps]);
};
