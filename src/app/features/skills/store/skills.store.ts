import { computed, inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
//mock
import { SkillsApiService } from '../../../core/services/skills-api';
//types
import { AgentSkill, NewSkill } from '../../../core/types/skill.types';


interface SkillsState {
  skills: AgentSkill[];
  lastSyncedSkills: AgentSkill[];
  error: string | null;
  failedInput: NewSkill | null;
}

const initialState: SkillsState = {
  skills: [],
  lastSyncedSkills: [],
  error: null,
  failedInput: null,
};

export const SkillsStore = signalStore(
  { providedIn: 'root' },

  withState(initialState),

  withComputed(({ skills }) => ({
    enabledSkills: computed(() => skills().filter((s) => s.enabled)),
    pendingCount: computed(
      () => skills().filter((s) => s.syncStatus === 'pending').length,
    ),
  })),

  withMethods((store, api = inject(SkillsApiService)) => ({
    addSkill(input: NewSkill): void {
      const skill: AgentSkill = {
        ...input,
        id: crypto.randomUUID(),
        syncStatus: 'pending',
      };

      patchState(store, (state) => ({
        skills: [...state.skills, skill],
        error: null,
      }));

      api.save(skill).subscribe({
        next: (saved) =>
          patchState(store, (state) => ({
            skills: state.skills.map((s) => (s.id === saved.id ? saved : s)),
            lastSyncedSkills: [...state.lastSyncedSkills, saved],
          })),
        error: () =>
          patchState(store, (state) => ({
            skills: [
              ...state.lastSyncedSkills,
              ...state.skills.filter(
                (s) => s.syncStatus === 'pending' && s.id !== skill.id,
              ),
            ],
             error: `Could not save "${skill.name}". `,
                failedInput: input,
          })),
      });
    },

     clearError(): void {
      patchState(store, { error: null, failedInput: null });
    },
  })),
    withMethods((store) => ({
    retryLast(): void {
      const input = store.failedInput();
      if (!input) return;
      patchState(store, { failedInput: null });
      store.addSkill(input);
    },
  })),
);