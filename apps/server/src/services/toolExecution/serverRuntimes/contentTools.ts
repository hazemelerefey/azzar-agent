import { ContentCardManifest } from '@azzar/builtin-tool-content-card';
import { ContentCardExecutionRuntime } from '@azzar/builtin-tool-content-card/executionRuntime';
import { ContentChartManifest } from '@azzar/builtin-tool-content-chart';
import { ContentChartExecutionRuntime } from '@azzar/builtin-tool-content-chart/executionRuntime';
import { ContentDiagramManifest } from '@azzar/builtin-tool-content-diagram';
import { ContentDiagramExecutionRuntime } from '@azzar/builtin-tool-content-diagram/executionRuntime';
import { ContentDocxManifest } from '@azzar/builtin-tool-content-docx';
import { ContentDocxExecutionRuntime } from '@azzar/builtin-tool-content-docx/executionRuntime';
import { ContentEmailManifest } from '@azzar/builtin-tool-content-email';
import { ContentEmailExecutionRuntime } from '@azzar/builtin-tool-content-email/executionRuntime';
import { ContentImageManifest } from '@azzar/builtin-tool-content-image';
import { ContentImageExecutionRuntime } from '@azzar/builtin-tool-content-image/executionRuntime';
import { ContentPdfManifest } from '@azzar/builtin-tool-content-pdf';
import { ContentPdfExecutionRuntime } from '@azzar/builtin-tool-content-pdf/executionRuntime';
import { ContentPptxManifest } from '@azzar/builtin-tool-content-pptx';
import { ContentPptxExecutionRuntime } from '@azzar/builtin-tool-content-pptx/executionRuntime';
import { ContentVideoManifest } from '@azzar/builtin-tool-content-video';
import { ContentVideoExecutionRuntime } from '@azzar/builtin-tool-content-video/executionRuntime';
import { ContentXlsxManifest } from '@azzar/builtin-tool-content-xlsx';
import { ContentXlsxExecutionRuntime } from '@azzar/builtin-tool-content-xlsx/executionRuntime';
import { OutputFormatterManifest } from '@azzar/builtin-tool-output-formatter';
import { OutputFormatterExecutionRuntime } from '@azzar/builtin-tool-output-formatter/executionRuntime';

import { type ServerRuntimeRegistration } from './types';

export const contentToolRuntimes: ServerRuntimeRegistration[] = [
  {
    factory: () => new OutputFormatterExecutionRuntime(),
    identifier: OutputFormatterManifest.identifier,
  },
  {
    factory: () => new ContentPptxExecutionRuntime(),
    identifier: ContentPptxManifest.identifier,
  },
  {
    factory: () => new ContentDocxExecutionRuntime(),
    identifier: ContentDocxManifest.identifier,
  },
  {
    factory: () => new ContentXlsxExecutionRuntime(),
    identifier: ContentXlsxManifest.identifier,
  },
  {
    factory: () => new ContentPdfExecutionRuntime(),
    identifier: ContentPdfManifest.identifier,
  },
  {
    factory: () => new ContentDiagramExecutionRuntime(),
    identifier: ContentDiagramManifest.identifier,
  },
  {
    factory: () => new ContentCardExecutionRuntime(),
    identifier: ContentCardManifest.identifier,
  },
  {
    factory: () => new ContentChartExecutionRuntime(),
    identifier: ContentChartManifest.identifier,
  },
  {
    factory: () => new ContentEmailExecutionRuntime(),
    identifier: ContentEmailManifest.identifier,
  },
  {
    factory: () => new ContentImageExecutionRuntime(),
    identifier: ContentImageManifest.identifier,
  },
  {
    factory: () => new ContentVideoExecutionRuntime(),
    identifier: ContentVideoManifest.identifier,
  },
];
