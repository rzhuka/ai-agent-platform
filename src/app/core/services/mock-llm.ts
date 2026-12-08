import { Injectable } from '@angular/core';
import { Observable, concatMap, delay, from, of, throwError, timer } from 'rxjs';
import { StreamChunk } from '../types/chat.types';

@Injectable({ providedIn: 'root' })

export class MockLlmService {
    private buildReply(prompt: string): string {
    return (
      `You asked: "${prompt}". Here is a simulated answer from the agent. ` +
      'In a real platform this text would arrive token by token from a ' +
      'language model, and the interface would render each piece as soon ' +
      'as it is received without redrawing the whole conversation.'
    );
  } 
  
  stream(prompt: string, messageId: string): Observable<StreamChunk> {
    if (prompt.toLowerCase().includes('error')) {
      return timer(600).pipe(
        concatMap(() => throwError(() => new Error('Mock API failure'))),
      );
    }

    const words = this.buildReply(prompt).split(' ');

    return from(words).pipe(
      concatMap((word, index) =>
        of<StreamChunk>({
          messageId,
          text: index === 0 ? word : ' ' + word,
          done: index === words.length - 1,
        }).pipe(delay(40 + Math.random() * 60)),
      ),
    );
  }


}
