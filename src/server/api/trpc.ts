import { initTRPC } from "@trpc/server";
import superjson from "superjson";
import { ZodError } from "zod";

interface CreateContextOptions {
  userId?: string;
}

const createInnerTRPCContext = (opts: CreateContextOptions) => {
  return {
    userId: opts.userId,
  };
};

export const createTRPCContext = async (_opts: { req: Request; res?: Response }) => {
  return createInnerTRPCContext({
    userId: undefined, // For demo purposes
  });
};

const t = initTRPC.context<typeof createTRPCContext>().create({
  transformer: superjson,
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError:
          error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
    };
  },
});

export const createTRPCRouter = t.router;

export const publicProcedure = t.procedure;