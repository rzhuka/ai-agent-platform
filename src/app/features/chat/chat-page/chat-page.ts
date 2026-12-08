import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ChatStore } from '../store/chat.store';

@Component({
  selector: 'app-chat-page',
  imports: [ReactiveFormsModule],
  templateUrl: './chat-page.html',
  styleUrl: './chat-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class ChatPage {
  protected readonly store = inject(ChatStore);
  protected readonly prompt = new FormControl('', { nonNullable: true });

  // Sends the user message to the chat store and resets the input field
  protected send(event: Event): void {
    event.preventDefault();
    const text = this.prompt.value.trim();
    if (!text || this.store.isStreaming()) return;
    this.store.addUserMessage(text);
    this.prompt.reset();
  }
}