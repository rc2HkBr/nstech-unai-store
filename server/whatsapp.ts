import { z } from 'zod';
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { getDb } from "./db";
import { products, categories } from "../drizzle/schema";
import { eq } from "drizzle-orm";

// Schema para produtos do WhatsApp
const WhatsAppProductSchema = z.object({
  name: z.string(),
  price: z.number(),
  originalPrice: z.number().optional(),
  description: z.string().optional(),
  category: z.string(),
  brand: z.string(),
  images: z.array(z.string()).optional(),
  stock: z.number().default(0),
  specifications: z.record(z.string(), z.string()).optional(),
});

const WhatsAppCatalogSchema = z.object({
  products: z.array(WhatsAppProductSchema),
  categories: z.array(z.object({
    name: z.string(),
    slug: z.string(),
    description: z.string().optional(),
  })),
});

export const whatsappRouter = router({
  // Importar catálogo do WhatsApp
  importCatalog: protectedProcedure
    .input(WhatsAppCatalogSchema)
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      try {
        // Importar categorias primeiro
        const importedCategories = [];
        for (const category of input.categories) {
          const existingCategory = await db
            .select()
            .from(categories)
            .where(eq(categories.slug, category.slug))
            .limit(1);

          if (existingCategory.length === 0) {
            await db.insert(categories).values({
              name: category.name,
              slug: category.slug,
              description: category.description || '',
            });
            const insertedCategory = await db
              .select()
              .from(categories)
              .where(eq(categories.slug, category.slug))
              .limit(1);
            if (insertedCategory.length > 0) {
              importedCategories.push({ ...category, id: insertedCategory[0].id });
            }
          } else {
            importedCategories.push({ ...category, id: existingCategory[0].id });
          }
        }

        // Importar produtos
        const importedProducts = [];
        for (const product of input.products) {
          // Encontrar categoria correspondente
          const category = importedCategories.find(cat => 
            cat.name.toLowerCase() === product.category.toLowerCase() ||
            cat.slug.toLowerCase() === product.category.toLowerCase()
          );

          if (!category) {
            console.warn(`Categoria não encontrada para produto: ${product.name}`);
            continue;
          }

          // Gerar slug do produto
          const slug = product.name
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-+|-+$/g, '');

          const specifications = Object.fromEntries(
            Object.entries(product.specifications ?? {}).map(([key, value]) => [key, String(value)])
          );

          // Verificar se o produto já existe
          const existingProduct = await db
            .select()
            .from(products)
            .where(eq(products.slug, slug))
            .limit(1);

          const productData = {
            categoryId: category.id,
            name: product.name,
            slug: slug,
            description: product.description || '',
            price: product.price.toString(),
            stock: product.stock,
            images: product.images || [],
            specifications,
            featured: 0,
          };

          if (existingProduct.length === 0) {
            await db.insert(products).values(productData);
            const insertedProduct = await db
              .select()
              .from(products)
              .where(eq(products.slug, slug))
              .limit(1);
            if (insertedProduct.length > 0) {
              importedProducts.push({ ...productData, id: insertedProduct[0].id });
            }
          } else {
            // Atualizar produto existente
            await db.update(products)
              .set(productData)
              .where(eq(products.slug, slug));
            importedProducts.push({ ...productData, id: existingProduct[0].id });
          }
        }

        return {
          success: true,
          importedCategories: importedCategories.length,
          importedProducts: importedProducts.length,
        };
      } catch (error) {
        console.error('Erro ao importar catálogo:', error);
        throw new Error('Falha ao importar catálogo do WhatsApp');
      }
    }),

  // Obter produtos do WhatsApp (simulação)
  getWhatsAppProducts: publicProcedure
    .query(async () => {
      // Simular dados do WhatsApp - substituir com integração real
      return {
        products: [
          {
            name: 'iPhone 17 Pro Max 512GB Laranja-Cósmico',
            price: 12599.10,
            originalPrice: 13999.00,
            description: 'iPhone 17 Pro Max com 512GB de armazenamento, tela de 6.9", 5G e câmera de 48MP',
            category: 'iphone',
            brand: 'Apple',
            stock: 5,
            images: ['/api/placeholder/400/400'],
            specifications: {
              'Tela': '6.9"',
              'Armazenamento': '512GB',
              'Câmera': '48MP',
              'Conectividade': '5G',
            },
          },
          {
            name: 'iPhone 17 256GB Preto',
            price: 6980.00,
            originalPrice: 8818.95,
            description: 'iPhone 17 com 256GB de armazenamento, tela de 6.3", 5G e câmera de 48MP',
            category: 'iphone',
            brand: 'Apple',
            stock: 10,
            images: ['/api/placeholder/400/400'],
            specifications: {
              'Tela': '6.3"',
              'Armazenamento': '256GB',
              'Câmera': '48MP',
              'Conectividade': '5G',
            },
          },
        ],
        categories: [
          { name: 'iPhone', slug: 'iphone', description: 'Todos os modelos iPhone' },
          { name: 'Samsung', slug: 'samsung', description: 'Galaxy S e outros modelos' },
          { name: 'Xiaomi', slug: 'xiaomi', description: 'Redmi e outros modelos' },
          { name: 'Motorola', slug: 'motorola', description: 'Edge e outros modelos' },
        ],
      };
    }),

  // Sincronizar produtos (atualizar preços e estoque)
  syncProducts: protectedProcedure
    .input(z.object({
      products: z.array(z.object({
        id: z.number(),
        price: z.number(),
        stock: z.number(),
      })),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      try {
        let updatedCount = 0;
        
        for (const productUpdate of input.products) {
          await db.update(products)
            .set({
              price: productUpdate.price.toString(),
              stock: productUpdate.stock,
              updatedAt: new Date(),
            })
            .where(eq(products.id, productUpdate.id));
          updatedCount++;
        }

        return {
          success: true,
          updatedProducts: updatedCount,
        };
      } catch (error) {
        console.error('Erro ao sincronizar produtos:', error);
        throw new Error('Falha ao sincronizar produtos');
      }
    }),
});

export type WhatsAppRouter = typeof whatsappRouter;
