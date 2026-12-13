import { TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { SkillsApiService } from '../../../core/services/skills-api';
import { AgentSkill, NewSkill } from '../../../core/types/skill.types';
import { SkillsStore } from './skills.store';

describe('SkillsStore', () => {
  const api = { save: jest.fn() };
  let store: InstanceType<typeof SkillsStore>;

const newSkill = (name: string): NewSkill => ({
  name,
  instructions: ['Keep answers short'],
  priority: 'medium',
  enabled: true,
});

  beforeEach(() => {
    api.save.mockReset();
    TestBed.configureTestingModule({
      providers: [{ provide: SkillsApiService, useValue: api }],
    });
    store = TestBed.inject(SkillsStore);
  });
// pending state
  it('pending: before the server answers', () => {
    api.save.mockReturnValueOnce(new Subject<AgentSkill>());

    store.addSkill(newSkill('Summarize'));

    expect(store.skills()).toHaveLength(1);
    expect(store.skills()[0].syncStatus).toBe('pending');
    expect(store.pendingCount()).toBe(1);
  });
// success state
  it('success: after server confirms it', () => {
    const save$ = new Subject<AgentSkill>();
    api.save.mockReturnValueOnce(save$);

    store.addSkill(newSkill('Summarize'));
    const sent: AgentSkill = api.save.mock.calls[0][0];
    save$.next({ ...sent, syncStatus: 'synced' });

    expect(store.skills()[0].syncStatus).toBe('synced');
    expect(store.pendingCount()).toBe(0);
  });

  // failed state
  it('failed: when the server rejects it', () => {
    const save$ = new Subject<AgentSkill>();
    api.save.mockReturnValueOnce(save$);

    store.addSkill(newSkill('this will fail'));
    save$.error(new Error('rejected'));

    expect(store.skills()).toEqual([]);
    expect(store.pendingCount()).toBe(0);
    expect(store.error()).not.toBeNull();
  });
    // rollback keeps what the server confirmed
  it('rollback: keeps the skills the server already confirmed', () => {
    const first$ = new Subject<AgentSkill>();
    const second$ = new Subject<AgentSkill>();
    api.save.mockReturnValueOnce(first$).mockReturnValueOnce(second$);

    store.addSkill(newSkill('Summarize'));
    const sent: AgentSkill = api.save.mock.calls[0][0];
    first$.next({ ...sent, syncStatus: 'synced' });
    first$.complete();

    store.addSkill(newSkill('this will fail'));
    second$.error(new Error('rejected'));

    expect(store.skills()).toHaveLength(1);
    expect(store.skills()[0].name).toBe('Summarize');
    expect(store.pendingCount()).toBe(0);
  });
});