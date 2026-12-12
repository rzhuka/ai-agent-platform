import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChatPage } from './chat-page';
import { provideTranslateService } from '@ngx-translate/core';

await TestBed.configureTestingModule({
  imports: [ChatPage],
  providers: [provideTranslateService()],
}).compileComponents();

describe('ChatPage', () => {
  let component: ChatPage;
  let fixture: ComponentFixture<ChatPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChatPage],
    }).compileComponents();

    fixture = TestBed.createComponent(ChatPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
