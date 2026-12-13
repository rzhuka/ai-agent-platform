import { TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { MockLlmService } from '../../../core/services/mock-llm';
import { StreamChunk } from '../../../core/types/chat.types';
import { ChatStore } from './chat.store';

describe('ChatStore', () => {
  let stream$: Subject<StreamChunk>;
  let store: InstanceType<typeof ChatStore>;

  const chunk = (text: string): StreamChunk => ({
    messageId: 'any',
    text,
    done: false,
  });

  beforeEach(() => {
    stream$ = new Subject<StreamChunk>();
    TestBed.configureTestingModule({
      providers: [
        { provide: MockLlmService, useValue: { stream: () => stream$ } },
      ],
    });
    store = TestBed.inject(ChatStore);
  });

  // streaming state
  it('streaming: adds the user message and an empty reply, and starts streaming', () => {
    expect(store.isEmpty()).toBe(true);

    store.sendPrompt('hi');

    expect(store.isEmpty()).toBe(false);
    expect(store.messages()).toHaveLength(2);
    expect(store.isStreaming()).toBe(true);
  });

  // completed state
  it('completed: adds each chunk to the reply and stops streaming at the end', () => {
    store.sendPrompt('hi');
    stream$.next(chunk('Hello'));
    stream$.next(chunk(' world'));
    stream$.complete();

    expect(store.lastMessage()?.content).toBe('Hello world');
    expect(store.isStreaming()).toBe(false);
  });

  // failed state
  it('failed: marks the reply as an error when the stream fails', () => {
    store.sendPrompt('hi');
    stream$.error(new Error('boom'));

    expect(store.lastMessage()?.status).toBe('error');
    expect(store.isStreaming()).toBe(false);
  });
});