import { fetchRequestHandler } from '@trpc/server/adapters/fetch';
import { type NextRequest } from 'next/server';

import { createLambdaContext } from '@/libs/trpc/lambda/context';
import { createTRPCErrorLogger } from '@/libs/trpc/utils/errorLogger';
import { prepareRequestForTRPC } from '@/libs/trpc/utils/request-adapter';
import { createResponseMeta } from '@/libs/trpc/utils/responseMeta';
import { lambdaRouter } from '@/server/routers/lambda';

const handler = async (req: NextRequest) => {
  try {
    // Clone the request to avoid "Response body object should not be disturbed or locked" error
    // in Next.js 16 when the body stream has been consumed by Next.js internal mechanisms
    const preparedReq = prepareRequestForTRPC(req);

    return await fetchRequestHandler({
      // Large-input queries (see the client's LARGE_INPUT_QUERY_PROCEDURES) are
      // sent as POST to dodge the GET URL length budget — let tRPC accept them.
      allowMethodOverride: true,

      /**
       * @link https://trpc.io/docs/v11/context
       */
      createContext: () => createLambdaContext(req),

      endpoint: '/trpc/lambda',

      onError: (opts) => {
        console.error('TRPC onError:', opts.error);
        createTRPCErrorLogger('lambda')(opts);
      },

      req: preparedReq,
      responseMeta: createResponseMeta,
      router: lambdaRouter,
    });
  } catch (err: any) {
    console.error('TRPC handler crash:', err);
    return new Response(JSON.stringify({ error: err?.message, stack: err?.stack }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export { handler as GET, handler as POST };
