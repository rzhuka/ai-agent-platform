import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'chat', pathMatch: 'full' },
  {
    path: 'chat',
    loadComponent: () =>
      import('./features/chat/chat-page/chat-page').then((m) => m.ChatPage),
  },
    {
    path: 'skills',
    loadComponent: () =>
      import('./features/skills/skills-page/skills-page').then(
        (m) => m.SkillsPage,
      ),
  },
];
