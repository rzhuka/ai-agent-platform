import { computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { ChatMessage } from '../../../core/types/chat.types';

interface ChatState {
  messages: ChatMessage[];
  isStreaming: boolean;
  error: string | null;
}

const initialState: ChatState = {
  messages: [],
  isStreaming: false,
  error: null,
};

export const ChatStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ messages }) => ({
    isEmpty: computed(() => messages().length === 0),
    lastMessage: computed(() => messages().at(-1) ?? null),
  })),
  withMethods((store) => ({

    // Adds a new message from the user to the chat state
    addUserMessage(content: string): void {
      const message: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'user',
        content,
        status: 'complete',
        createdAt: Date.now(),
      };
      patchState(store, (state) => ({
        messages: [...state.messages, message],
        error: null,
      }));
    },
    // Starts a new assistant message and returns its ID
    startAssistantMessage(): string {
      const id = crypto.randomUUID();
      const message: ChatMessage = {
        id,
        role: 'assistant',
        content: '',
        status: 'streaming',
        createdAt: Date.now(),
      };
      patchState(store, (state) => ({
        messages: [...state.messages, message],
        isStreaming: true,
      }));
      return id;
    },

    // Appends a chunk of text to an existing assistant message
    appendChunk(messageId: string, text: string): void {
      patchState(store, (state) => ({
        messages: state.messages.map((m) =>
          m.id === messageId ? { ...m, content: m.content + text } : m,
        ),
      }));
    },
    // Complete and stops streaming
    finishStream(messageId: string): void {
      patchState(store, (state) => ({
        isStreaming: false,
        messages: state.messages.map((m) =>
          m.id === messageId ? { ...m, status: 'complete' } : m,
        ),
      }));
    },
    // Manages a failed stream and updates the error state
    failStream(messageId: string, error: string): void {
      patchState(store, (state) => ({
        isStreaming: false,
        error,
        messages: state.messages.map((m) =>
          m.id === messageId ? { ...m, status: 'error' } : m,
        ),
      }));
    },

    clearChat(): void {
      patchState(store, initialState);
    },
  })),
);