import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || 'demo-key');

export const chatRouter = createTRPCRouter({
  sendMessage: publicProcedure
    .input(z.object({ 
      message: z.string().min(1),
      conversationId: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      try {
        if (!process.env.GOOGLE_API_KEY) {
          // Return a demo response if no API key is configured
          return {
            message: `Demo response to: "${input.message}". Please configure GOOGLE_API_KEY environment variable for real AI responses.`,
            timestamp: new Date(),
          };
        }

        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const result = await model.generateContent(input.message);
        const response = await result.response;
        const text = response.text();

        return {
          message: text,
          timestamp: new Date(),
        };
      } catch (error) {
        console.error("Error generating response:", error);
        return {
          message: "Sorry, I'm having trouble generating a response right now. Please try again later.",
          timestamp: new Date(),
        };
      }
    }),

  generateImage: publicProcedure
    .input(z.object({ 
      prompt: z.string().min(1),
    }))
    .mutation(async ({ input }) => {
      try {
        let description = `Generated image description for: ${input.prompt}`;
        
        if (process.env.GOOGLE_API_KEY) {
          const model = genAI.getGenerativeModel({ model: "gemini-pro" });
          const result = await model.generateContent(`Create a detailed description for an image based on this prompt: ${input.prompt}`);
          const response = await result.response;
          description = response.text();
        }

        return {
          imageUrl: `https://picsum.photos/400/400?random=${Date.now()}`, // Placeholder image
          description,
          timestamp: new Date(),
        };
      } catch (error) {
        console.error("Error generating image:", error);
        return {
          imageUrl: `https://picsum.photos/400/400?random=${Date.now()}`,
          description: `Demo image for: ${input.prompt}`,
          timestamp: new Date(),
        };
      }
    }),
});