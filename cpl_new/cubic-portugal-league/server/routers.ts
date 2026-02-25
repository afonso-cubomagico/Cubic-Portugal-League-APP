import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  chat: router({
    send: publicProcedure
      .input(
        z.object({
          senderName: z.string(),
          recipientName: z.string(),
          message: z.string(),
        })
      )
      .mutation(({ input }) => {
        return db.sendMessage({
          senderName: input.senderName,
          recipientName: input.recipientName,
          message: input.message,
        });
      }),

    getConversation: publicProcedure
      .input(
        z.object({
          user1: z.string(),
          user2: z.string(),
        })
      )
      .query(({ input }) => {
        return db.getConversation(input.user1, input.user2);
      }),
  }),
});

export type AppRouter = typeof appRouter;
