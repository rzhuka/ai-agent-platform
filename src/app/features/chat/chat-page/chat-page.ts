import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ChatStore } from '../store/chat.store';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-chat-page',
  imports: [ReactiveFormsModule, TranslatePipe],
  templateUrl: './chat-page.html',
  styleUrl: './chat-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class ChatPage {
  protected readonly store = inject(ChatStore);
  protected readonly translate = inject(TranslateService);
  protected readonly prompt = new FormControl('', { nonNullable: true });
 readonly suggestions = [
  { text: 'chat.suggestions.summarize.text', tag: 'chat.suggestions.summarize.tag' },
  { text: 'chat.suggestions.status.text', tag: 'chat.suggestions.status.tag' },
  { text: 'chat.suggestions.capabilities.text', tag: 'chat.suggestions.capabilities.tag' },
];

protected ask(text: string): void {
  const textTranslated = this.translate.instant(text);
  this.pinned.set(true);
  this.store.sendPrompt(textTranslated);
}

protected onEnter(event: Event): void {
  if (!(event as KeyboardEvent).shiftKey) {
    this.send(event);
  }
}
  private readonly list = viewChild.required<ElementRef<HTMLElement>>('list');
  // equal to useState
  protected readonly pinned = signal(true);

  constructor() {
    // useEffect
    effect(() => {
      this.store.messages();
      if (this.pinned()) {
        requestAnimationFrame(() => this.scrollToBottom());
      }
    });
  }

  protected send(event: Event): void {
    event.preventDefault();
    const text = this.prompt.value.trim();
    if (!text || this.store.isStreaming()) return;
    this.pinned.set(true);
    this.store.sendPrompt(text);
    this.prompt.reset();
  }

  protected onScroll(): void {
    //same with ref in React
    const el = this.list().nativeElement;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    this.pinned.set(distanceFromBottom < 40);
  }

  protected jumpToLatest(): void {
    this.pinned.set(true);
    this.scrollToBottom();
  }

  private scrollToBottom(): void {
    const el = this.list().nativeElement;
    el.scrollTop = el.scrollHeight;
  }
}