import { getDb as db } from "./db";
import { categories, products } from "../drizzle/schema";
import { eq } from "drizzle-orm";

export async function seedCategories() {
  try {
    const dbInstance = await db();
    if (!dbInstance) {
      console.warn("[Seed] Database not available");
      return;
    }

    // 1. Seed Categories
    const existingCategories = await dbInstance.select().from(categories);
    
    if (existingCategories.length === 0) {
      console.log("[Seed] Seeding categories...");
      
      const cats = [
        { name: "iPhone", slug: "iphone", description: "Smartphones Apple iPhone - Os mais avançados" },
        { name: "Xiaomi", slug: "xiaomi", description: "Smartphones Xiaomi - Excelente custo-benefício" },
        { name: "Redmi", slug: "redmi", description: "Smartphones Redmi - Linha econômica da Xiaomi" },
        { name: "Realme", slug: "realme", description: "Smartphones Realme - Performance e estilo" },
        { name: "Promoções", slug: "promocoes", description: "Ofertas especiais e celulares em promoção" },
        { name: "Acessórios", slug: "acessorios", description: "Capas, películas, carregadores e mais" },
      ];

      for (const cat of cats) {
        await dbInstance.insert(categories).values(cat);
      }
      
      console.log("[Seed] Categories seeded successfully!");
    } else {
      console.log("[Seed] Categories already exist, skipping.");
    }

    // 2. Seed Products
    const existingProducts = await dbInstance.select().from(products);

    // If we have few products (likely just the initial mock ones), let's clear and re-seed with the full list
    if (existingProducts.length < 5) {
      console.log("[Seed] Clearing old products and re-seeding...");
      await dbInstance.delete(products);
      
      console.log("[Seed] Seeding products...");

      // Get category IDs
      const cats = await dbInstance.select().from(categories);
      const iphoneCat = cats.find(c => c.slug === "iphone");
      const xiaomiCat = cats.find(c => c.slug === "xiaomi");
      const redmiCat = cats.find(c => c.slug === "redmi");
      const realmeCat = cats.find(c => c.slug === "realme");

      if (!iphoneCat || !xiaomiCat || !redmiCat || !realmeCat) {
        console.warn("[Seed] Categories not found, skipping product seed.");
        return;
      }

      const prods = [
        // iPhone
        {
          name: 'iPhone 17 Pro Max 512GB Titânio Natural',
          slug: 'iphone-17-pro-max-512gb-titanio-natural',
          price: "12599.10",
          categoryId: iphoneCat.id,
          stock: 10,
          featured: 1,
          description: "O iPhone mais avançado já criado. Com design em titânio, chip A18 Pro e sistema de câmera Pro de 48MP.",
          images: ['/product-images/iphone15promax-natural.svg'],
          specifications: { "Tela": "6.9 Super Retina XDR", "Processador": "A18 Pro", "Armazenamento": "512GB" }
        },
        {
          name: 'iPhone 17 Apple 256GB Preto',
          slug: 'iphone-17-apple-256gb-preto',
          price: "6980.00",
          categoryId: iphoneCat.id,
          stock: 15,
          featured: 1,
          description: "Poderoso em tudo. Novo chip A17 Bionic e câmera avançada.",
          images: ['/product-images/iphone15-black.svg'],
          specifications: { "Tela": "6.3 Super Retina XDR", "Processador": "A17 Bionic", "Armazenamento": "256GB" }
        },
        {
          name: 'iPhone 17 Pro 128GB Titânio Azul',
          slug: 'iphone-17-pro-128gb-titanio-azul',
          price: "8499.00",
          categoryId: iphoneCat.id,
          stock: 12,
          featured: 1,
          description: "Design em titânio aeroespacial. Desempenho gráfico de próxima geração.",
          images: ['/product-images/iphone15pro-blue.svg'],
          specifications: { "Tela": "6.3 Super Retina XDR", "Processador": "A18 Pro", "Armazenamento": "128GB" }
        },
        {
          name: 'iPhone 16 Pro Max 256GB Roxo Profundo',
          slug: 'iphone-16-pro-max-256gb-roxo-profundo',
          price: "9299.00",
          categoryId: iphoneCat.id,
          stock: 5,
          featured: 0,
          description: "Uma maneira mágica de interagir com o iPhone. Câmera de 48MP.",
          images: ['/product-images/iphone14promax-purple.svg'],
          specifications: { "Tela": "6.7 Super Retina XDR", "Processador": "A17 Pro", "Armazenamento": "256GB" }
        },
        {
          name: 'iPhone 15 128GB Estelar',
          slug: 'iphone-15-128gb-estelar',
          price: "4599.00",
          categoryId: iphoneCat.id,
          stock: 30,
          featured: 0,
          description: "Superpoderes. Superacessível. Chip A16 Bionic ultrarrápido.",
          images: ['/product-images/iphone13-starlight.svg'],
          specifications: { "Tela": "6.1 Super Retina XDR", "Processador": "A16 Bionic", "Armazenamento": "128GB" }
        },

        // Xiaomi
        {
          name: 'Xiaomi 14 Ultra 512GB Preto',
          slug: 'xiaomi-14-ultra-512gb-preto',
          price: "7249.00",
          categoryId: xiaomiCat.id,
          stock: 8,
          featured: 1,
          description: "Lente Leica de nova geração. Fotografia profissional no seu bolso.",
          images: ['/product-images/xiaomi14-ultra-black.svg'],
          specifications: { "Tela": "6.73 AMOLED 120Hz", "Processador": "Snapdragon 8 Gen 3", "Armazenamento": "512GB" }
        },
        {
          name: 'Xiaomi 14 512GB Verde',
          slug: 'xiaomi-14-512gb-verde',
          price: "5499.00",
          categoryId: xiaomiCat.id,
          stock: 12,
          featured: 1,
          description: "Tamanho compacto, performance gigante. Lentes Leica Summilux.",
          images: ['/product-images/xiaomi14-green.svg'],
          specifications: { "Tela": "6.36 AMOLED 120Hz", "Processador": "Snapdragon 8 Gen 3", "Armazenamento": "512GB" }
        },
        {
          name: 'Xiaomi 13T Pro 512GB Azul',
          slug: 'xiaomi-13t-pro-512gb-azul',
          price: "4299.00",
          categoryId: xiaomiCat.id,
          stock: 10,
          featured: 0,
          description: "A essência da obra-prima. Câmera profissional Leica de 50MP.",
          images: ['/product-images/xiaomi13t-pro-blue.svg'],
          specifications: { "Tela": "6.67 AMOLED 144Hz", "Processador": "Dimensity 9200+", "Armazenamento": "512GB" }
        },
        {
          name: 'Xiaomi 13 Lite 256GB Rosa',
          slug: 'xiaomi-13-lite-256gb-rosa',
          price: "2499.00",
          categoryId: xiaomiCat.id,
          stock: 20,
          featured: 0,
          description: "Onde o estilo encontra a tecnologia. Câmera selfie dupla com Dynamic Framing.",
          images: ['/product-images/xiaomi13-lite-pink.svg'],
          specifications: { "Tela": "6.55 AMOLED 120Hz", "Processador": "Snapdragon 7 Gen 1", "Armazenamento": "256GB" }
        },
        {
          name: 'Xiaomi 12T Pro 256GB Prata',
          slug: 'xiaomi-12t-pro-256gb-prata',
          price: "3199.00",
          categoryId: xiaomiCat.id,
          stock: 5,
          featured: 0,
          description: "Câmera de 200MP para detalhes extremos. Carregamento HyperCharge de 120W.",
          images: ['/product-images/xiaomi12t-pro-silver.svg'],
          specifications: { "Tela": "6.67 AMOLED 120Hz", "Processador": "Snapdragon 8+ Gen 1", "Armazenamento": "256GB" }
        },

        // Redmi
        {
          name: 'Redmi Note 13 Pro+ 5G 512GB Roxo',
          slug: 'redmi-note-13-pro-plus-5g-512gb-roxo',
          price: "2699.00",
          categoryId: redmiCat.id,
          stock: 25,
          featured: 1,
          description: "Cada detalhe icônico. Câmera de 200MP com OIS e carregamento de 120W.",
          images: ['/product-images/redmi-note13proplus-purple.svg'],
          specifications: { "Tela": "6.67 AMOLED 120Hz", "Processador": "Dimensity 7200-Ultra", "Armazenamento": "512GB" }
        },
        {
          name: 'Redmi Note 13 Pro 5G 256GB Verde',
          slug: 'redmi-note-13-pro-5g-256gb-verde',
          price: "1999.00",
          categoryId: redmiCat.id,
          stock: 30,
          featured: 1,
          description: "Câmera de 200MP ultra-nítida com OIS. Tela AMOLED de 1.5K.",
          images: ['/product-images/redmi-note13pro-green.svg'],
          specifications: { "Tela": "6.67 AMOLED 120Hz", "Processador": "Snapdragon 7s Gen 2", "Armazenamento": "256GB" }
        },
        {
          name: 'Redmi Note 13 5G 256GB Preto',
          slug: 'redmi-note-13-5g-256gb-preto',
          price: "1499.00",
          categoryId: redmiCat.id,
          stock: 40,
          featured: 0,
          description: "Super claro, super rápido. Câmera tripla de 108MP.",
          images: ['/product-images/redmi-note13-black.svg'],
          specifications: { "Tela": "6.67 AMOLED 120Hz", "Processador": "Dimensity 6080", "Armazenamento": "256GB" }
        },
        {
          name: 'Redmi Note 12 Pro 5G 256GB Azul',
          slug: 'redmi-note-12-pro-5g-256gb-azul',
          price: "1599.00",
          categoryId: redmiCat.id,
          stock: 15,
          featured: 0,
          description: "O favorito dos fãs. Câmera Sony IMX766 com OIS.",
          images: ['/product-images/redmi-note12pro-blue.svg'],
          specifications: { "Tela": "6.67 Flow AMOLED 120Hz", "Processador": "Dimensity 1080", "Armazenamento": "256GB" }
        },
        {
          name: 'Redmi 13C 256GB Verde',
          slug: 'redmi-13c-256gb-verde',
          price: "999.00",
          categoryId: redmiCat.id,
          stock: 50,
          featured: 0,
          description: "Tela suave de 90Hz. Câmera tripla de 50MP com IA.",
          images: ['/product-images/redmi-13c-green.svg'],
          specifications: { "Tela": "6.74 HD+ 90Hz", "Processador": "Helio G85", "Armazenamento": "256GB" }
        },

        // Realme
        {
          name: 'Realme GT 5 Pro 1TB Preto',
          slug: 'realme-gt-5-pro-1tb-preto',
          price: "4999.00",
          categoryId: realmeCat.id,
          stock: 5,
          featured: 1,
          description: "Desempenho sem limites. Snapdragon 8 Gen 3 e câmera periscópica.",
          images: ['/product-images/realme-gt5pro-black.svg'],
          specifications: { "Tela": "6.78 AMOLED 144Hz", "Processador": "Snapdragon 8 Gen 3", "Armazenamento": "1TB" }
        },
        {
          name: 'Realme 12 Pro+ 5G 512GB Bege',
          slug: 'realme-12-pro-plus-5g-512gb-bege',
          price: "2999.00",
          categoryId: realmeCat.id,
          stock: 15,
          featured: 1,
          description: "Mestre do retrato. Câmera periscópica de 64MP.",
          images: ['/product-images/realme-12proplus-beige.svg'],
          specifications: { "Tela": "6.7 AMOLED 120Hz", "Processador": "Snapdragon 7s Gen 2", "Armazenamento": "512GB" }
        },
        {
          name: 'Realme 11 Pro+ 5G 512GB Verde',
          slug: 'realme-11-pro-plus-5g-512gb-verde',
          price: "2399.00",
          categoryId: realmeCat.id,
          stock: 20,
          featured: 0,
          description: "Design de luxo. Câmera de 200MP com zoom lossless de 4x.",
          images: ['/product-images/realme-11proplus-green.svg'],
          specifications: { "Tela": "6.7 AMOLED 120Hz", "Processador": "Dimensity 7050", "Armazenamento": "512GB" }
        },
        {
          name: 'Realme C67 256GB Preto',
          slug: 'realme-c67-256gb-preto',
          price: "1199.00",
          categoryId: realmeCat.id,
          stock: 35,
          featured: 0,
          description: "O novo campeão. Câmera de 108MP e Snapdragon 685.",
          images: ['/product-images/realme-c67-black.svg'],
          specifications: { "Tela": "6.72 FHD+ 90Hz", "Processador": "Snapdragon 685", "Armazenamento": "256GB" }
        },
        {
          name: 'Realme C55 256GB Sunshower',
          slug: 'realme-c55-256gb-sunshower',
          price: "1099.00",
          categoryId: realmeCat.id,
          stock: 30,
          featured: 0,
          description: "Campeão em memória. 64MP com IA e carregamento de 33W.",
          images: ['/product-images/realme-c55-sunshower.svg'],
          specifications: { "Tela": "6.72 FHD+ 90Hz", "Processador": "Helio G88", "Armazenamento": "256GB" }
        },
      ];

      for (const prod of prods) {
        await dbInstance.insert(products).values(prod);
      }
      console.log("[Seed] Products seeded successfully!");
    } else {
      console.log("[Seed] Products already exist, skipping.");
    }

  } catch (error) {
    console.error("[Seed] Error seeding categories/products:", error);
  }
}
