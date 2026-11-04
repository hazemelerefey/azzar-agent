import {
  BaseExecutor,
  type BuiltinToolResult,
  checkScope,
  directionForBlock,
  formatOutputText,
  type IBuiltinToolExecutor,
  validationError,
} from '@azzar/tools-core';

import {
  OutputFormatterApiName,
  OutputFormatterIdentifier,
  type OutputFormatterParams,
} from '../types';

class OutputFormatterExecutor
  extends BaseExecutor<typeof OutputFormatterApiName>
  implements IBuiltinToolExecutor
{
  readonly identifier = OutputFormatterIdentifier;
  protected readonly apiEnum = OutputFormatterApiName;

  formatText = async (params: OutputFormatterParams): Promise<BuiltinToolResult> => {
    const denied = checkScope(
      params.context,
      ['global', 'project'] as never,
      'azzar-output-formatter',
    );
    if (denied) return denied;
    if (typeof params.text !== 'string')
      return validationError('azzar-output-formatter', 'text must be a string');
    if (params.enabled === false) {
      const resultOff = {
        content: params.text,
        directionCounts: { ltr: 0, rtl: 0 },
        formatted: false,
      };
      return { content: params.text, state: { result: resultOff, status: 'ok' }, success: true };
    }
    const formatted = formatOutputText(params.text, true);
    let rtl = 0;
    let ltr = 0;
    for (const paragraph of params.text.split('\n\n')) {
      const direction = directionForBlock(paragraph);
      if (direction === 'rtl') rtl += 1;
      if (direction === 'ltr') ltr += 1;
    }
    const result = {
      content: formatted,
      directionCounts: { ltr, rtl },
      formatted: true,
      originalLength: params.text.length,
    };
    return { content: formatted, state: { result, status: 'ok' }, success: true };
  };
}

export const outputFormatterExecutor = new OutputFormatterExecutor();
