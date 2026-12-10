import { computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { User } from '../types/auth.types';

interface AuthState {
  user: User | null;
}

const initialState: AuthState = {
  user: { id: 'u1', name: 'Jane Doe', role: 'admin' },
};

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ user }) => ({
    isAuthenticated: computed(() => user() !== null),
    isAdmin: computed(() => user()?.role === 'admin'),
  })),
  withMethods((store) => ({
    signInAs(user: User): void {
      patchState(store, { user });
    },
    signOut(): void {
      patchState(store, { user: null });
    },
  })),
);