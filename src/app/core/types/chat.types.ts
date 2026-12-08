export type MessageRole = 'user' | 'assistant';
export type MessageStatus = 'streaming' | 'complete' | 'error';

export interface ChatMessage {
  readonly id: string;
  readonly role: MessageRole;
  content: string;
  status: MessageStatus;
  readonly createdAt: number;
}

export interface StreamChunk {
  readonly messageId: string;
  readonly text: string;
  readonly done: boolean;
}