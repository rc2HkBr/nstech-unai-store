import { router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import path from "path";
import fs from "fs";
import { randomUUID } from "crypto";

export const uploadRouter = router({
  uploadProductImage: protectedProcedure
    .input(z.object({
      imageData: z.string(), // Base64 encoded image
      fileName: z.string(),
      mimeType: z.string(),
      productId: z.number().optional(),
      imageType: z.enum(['main', 'gallery', 'thumbnail', 'banner']).default('gallery')
    }))
    .mutation(async ({ input }) => {
      try {
        // Create upload directory if it doesn't exist
        const uploadBase = path.join(process.cwd(), 'server', 'public', 'uploads');
        const uploadPath = path.join(uploadBase, input.imageType === 'banner' ? 'banners' : 'product-images');
        
        if (!fs.existsSync(uploadPath)) {
          fs.mkdirSync(uploadPath, { recursive: true });
        }

        // Extract file extension from mime type
        const ext = input.mimeType.split('/')[1];
        const fileName = `${randomUUID()}-${Date.now()}.${ext}`;
        const filePath = path.join(uploadPath, fileName);

        // Remove data URL prefix if present
        const base64Data = input.imageData.replace(/^data:image\/\w+;base64,/, '');
        
        // Write file to disk
        fs.writeFileSync(filePath, base64Data, 'base64');

        const fileUrl = `/uploads/${input.imageType === 'banner' ? 'banners' : 'product-images'}/${fileName}`;

        return {
          success: true,
          fileUrl,
          fileName,
          fileSize: Buffer.byteLength(base64Data, 'base64'),
          mimeType: input.mimeType,
          productId: input.productId,
          imageType: input.imageType
        };
      } catch (error) {
        throw new Error(`Upload failed: ${error}`);
      }
    }),

  deleteProductImage: protectedProcedure
    .input(z.object({
      fileName: z.string()
    }))
    .mutation(async ({ input }) => {
      const filePath = path.join(process.cwd(), 'server', 'public', 'uploads', 'product-images', input.fileName);
      
      try {
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
          return { success: true, message: 'File deleted successfully' };
        } else {
          return { success: false, message: 'File not found' };
        }
      } catch (error) {
        return { success: false, message: `Error deleting file: ${error}` };
      }
    }),

  listProductImages: protectedProcedure
    .input(z.object({
      productId: z.number().optional()
    }).optional())
    .query(async ({ input }) => {
      const uploadPath = path.join(process.cwd(), 'server', 'public', 'uploads', 'product-images');
      
      try {
        if (!fs.existsSync(uploadPath)) {
          return { images: [] };
        }

        const files = fs.readdirSync(uploadPath);
        const images = files
          .filter(file => {
            const ext = path.extname(file).toLowerCase();
            return ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'].includes(ext);
          })
          .map(file => ({
            fileName: file,
            fileUrl: `/uploads/product-images/${file}`,
            size: fs.statSync(path.join(uploadPath, file)).size,
            createdAt: fs.statSync(path.join(uploadPath, file)).birthtime
          }));

        return { images };
      } catch (error) {
        return { images: [] };
      }
    })
});
