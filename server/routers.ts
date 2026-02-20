import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { getProducts, getProductBySlug, createProduct, getCategories, createCategory, getCategoryBySlug, createOrder, getOrderByExternalId, updateOrderStatus } from "./db";
import { whatsappRouter } from "./whatsapp";
import { uploadRouter } from "./upload";
import { paymentRouter } from "./payment";
import { siteRouter } from "./site";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Produtos e Categorias
  products: router({
    list: publicProcedure
      .input(z.object({ categoryId: z.number().optional(), featured: z.boolean().optional() }).optional())
      .query(async ({ input }) => {
        return getProducts(input);
      }),
    bySlug: publicProcedure
      .input(z.string())
      .query(async ({ input }) => {
        return getProductBySlug(input);
      }),
    create: publicProcedure
      .input(z.object({
        name: z.string(),
        price: z.string(),
        originalPrice: z.string().optional(),
        stock: z.number(),
        categoryId: z.number(),
        description: z.string(),
        images: z.array(z.string()),
        specifications: z.record(z.string(), z.string()).optional(),
        featured: z.boolean().optional().default(false),
      }))
      .mutation(async ({ input }) => {
        // Generate slug from name
        const slug = input.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        
        // Remove accents from slug
        const cleanSlug = slug.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

        await createProduct({
          ...input,
          slug: cleanSlug,
          // Ensure featured is 0 or 1 for database
          featured: input.featured ? 1 : 0
        });
        
        return { success: true, slug: cleanSlug };
      }),
  }),
  site: siteRouter,
  categories: router({
    list: publicProcedure.query(async () => {
      return getCategories();
    }),
    bySlug: publicProcedure
      .input(z.string())
      .query(async ({ input }) => {
        return getCategoryBySlug(input);
      }),
    create: protectedProcedure
      .input(z.object({
        name: z.string(),
        description: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const slug = input.name
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, "");

        await createCategory({
          name: input.name,
          slug,
          description: input.description,
        });

        return { success: true, slug };
      }),
  }),
  orders: router({
    create: publicProcedure
      .input(z.object({
        externalId: z.string(),
        customerName: z.string(),
        customerEmail: z.string().email(),
        customerPhone: z.string(),
        customerAddress: z.string(),
        customerCEP: z.string(),
        totalAmount: z.string(),
        paymentMethod: z.string(),
        installments: z.number().default(1),
        items: z.array(z.object({ productId: z.number(), quantity: z.number(), price: z.string() })),
      }))
      .mutation(async ({ input }) => {
        return createOrder({
          ...input,
          status: "pending",
        });
      }),
    getByExternalId: publicProcedure
      .input(z.string())
      .query(async ({ input }) => {
        return getOrderByExternalId(input);
      }),
    updateStatus: publicProcedure
      .input(z.object({ externalId: z.string(), status: z.string() }))
      .mutation(async ({ input }) => {
        return updateOrderStatus(input.externalId, input.status);
      }),
  }),

  // WhatsApp Integration
  whatsapp: whatsappRouter,
  
  // File Upload
  upload: uploadRouter,

  // Payment
  payment: paymentRouter,
});

export type AppRouter = typeof appRouter;
