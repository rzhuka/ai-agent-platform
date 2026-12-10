import { Routes } from '@angular/router';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'chat', pathMatch: 'full' },
  {
    path: 'chat',
    loadComponent: () =>
      import('./features/chat/chat-page/chat-page').then((m) => m.ChatPage),
  },
      {
    path: 'skills',
    canActivate: [roleGuard('admin')],
    loadComponent: () =>
      import('./features/skills/skills-page/skills-page').then(
        (m) => m.SkillsPage,
      ),
  },
    {
    path: 'unauthorized',
    loadComponent: () =>
      import('./features/unauthorized/unauthorized-page/unauthorized-page').then(
        (m) => m.UnauthorizedPage,
      ),
  },
];
