export type SyncStatus = 'synced' | 'pending' | 'failed';
export type SkillPriority = 'low' | 'medium' | 'high';

export const SKILL_PRIORITIES: readonly SkillPriority[] = [
  'low',
  'medium',
  'high',
];

export interface AgentSkill {
  readonly id: string;
  name: string;
  instructions: readonly string[];
  enabled: boolean;
  syncStatus: SyncStatus;
  priority: SkillPriority;
}

export type NewSkill = Omit<AgentSkill, 'id' | 'syncStatus'>;