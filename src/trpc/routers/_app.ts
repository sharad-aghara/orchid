import { z } from 'zod';
import { baseProcedure, createTRPCRouter } from '../init';
// import { TRPCError } from '@trpc/server';
export const appRouter = createTRPCRouter({
  hello: baseProcedure
    .input(
      z.object({
        text: z.string(),
      }),
    )
    .query((opts) => {
      // to check if Suspanse and ErrorBoundary are working from app/(home)/page.tsx
      // uncomment below line to test ErrorBoundary - and wait for 3-4 seconds on home page to see the error
      // throw new TRPCError({ code: 'BAD_REQUEST' }) 

      return {
        greeting: `hello ${opts.input.text}`,
      };
    }),
});
// export type definition of API
export type AppRouter = typeof appRouter;