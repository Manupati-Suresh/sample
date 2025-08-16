import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { UserProvider } from '@auth0/nextjs-auth0';
import ChatPage from '~/app/chat/page';

// Mock the tRPC provider
jest.mock('~/app/_trpc/provider', () => ({
  api: {
    chat: {
      sendMessage: {
        useMutation: () => ({
          mutate: jest.fn(),
          isPending: false,
        }),
      },
      generateImage: {
        useMutation: () => ({
          mutate: jest.fn(),
          isPending: false,
        }),
      },
    },
  },
}));

// Mock Auth0
jest.mock('@auth0/nextjs-auth0', () => ({
  useUser: () => ({
    user: {
      name: 'Test User',
      email: 'test@example.com',
      picture: 'https://example.com/avatar.jpg',
    },
    isLoading: false,
  }),
  UserProvider: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

describe('ChatPage', () => {
  it('renders chat interface for authenticated user', () => {
    render(<ChatPage />);
    
    expect(screen.getByText('ChatGPT Clone')).toBeInTheDocument();
    expect(screen.getByText('Test User')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Type your message/)).toBeInTheDocument();
  });

  it('shows welcome message when no messages', () => {
    render(<ChatPage />);
    
    expect(screen.getByText('Start a conversation')).toBeInTheDocument();
    expect(screen.getByText('Ask me anything or request an image generation!')).toBeInTheDocument();
  });

  it('allows typing in message input', () => {
    render(<ChatPage />);
    
    const input = screen.getByPlaceholderText(/Type your message/) as HTMLTextAreaElement;
    fireEvent.change(input, { target: { value: 'Hello, world!' } });
    
    expect(input.value).toBe('Hello, world!');
  });

  it('has send button that is enabled when message is typed', () => {
    render(<ChatPage />);
    
    const input = screen.getByPlaceholderText(/Type your message/);
    const sendButton = screen.getByText('Send');
    
    expect(sendButton).toBeDisabled();
    
    fireEvent.change(input, { target: { value: 'Test message' } });
    expect(sendButton).toBeEnabled();
  });
});