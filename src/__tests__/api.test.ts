import { chatRouter } from '~/server/api/routers/chat';
import { createTRPCMsw } from 'msw-trpc';
import { appRouter } from '~/server/api/root';

// Mock Google Generative AI
jest.mock('@google/generative-ai', () => ({
  GoogleGenerativeAI: jest.fn().mockImplementation(() => ({
    getGenerativeModel: jest.fn().mockReturnValue({
      generateContent: jest.fn().mockResolvedValue({
        response: {
          text: () => 'Mocked AI response',
        },
      }),
    }),
  })),
}));

describe('Chat API', () => {
  const mockContext = {
    session: {
      user: {
        sub: 'test-user-id',
        name: 'Test User',
        email: 'test@example.com',
      },
    },
  };

  it('should send message and get response', async () => {
    const caller = appRouter.createCaller(mockContext);
    
    const result = await caller.chat.sendMessage({
      message: 'Hello, AI!',
    });

    expect(result).toHaveProperty('message');
    expect(result).toHaveProperty('timestamp');
    expect(typeof result.message).toBe('string');
    expect(result.timestamp).toBeInstanceOf(Date);
  });

  it('should generate image description', async () => {
    const caller = appRouter.createCaller(mockContext);
    
    const result = await caller.chat.generateImage({
      prompt: 'A beautiful sunset',
    });

    expect(result).toHaveProperty('imageUrl');
    expect(result).toHaveProperty('description');
    expect(result).toHaveProperty('timestamp');
    expect(typeof result.imageUrl).toBe('string');
    expect(typeof result.description).toBe('string');
    expect(result.timestamp).toBeInstanceOf(Date);
  });

  it('should require authentication', async () => {
    const unauthenticatedContext = { session: null };
    const caller = appRouter.createCaller(unauthenticatedContext);
    
    await expect(
      caller.chat.sendMessage({ message: 'Hello' })
    ).rejects.toThrow('UNAUTHORIZED');
  });
});