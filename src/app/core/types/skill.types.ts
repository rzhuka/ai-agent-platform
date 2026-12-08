export type SyncStatus = 'synced' | 'pending' | 'failed';

export interface AgentSkill {
  readonly id: string;
  name: string;
  instructions: string;
  enabled: boolean;
  syncStatus: SyncStatus;
}

export type NewSkill = Omit<AgentSkill, 'id' | 'syncStatus'>;