import { Injectable } from '@angular/core';
import { Observable, concatMap, of, throwError, timer } from 'rxjs';
import { AgentSkill } from '../types/skill.types';
import { skillSchema } from '../validation/skill.schema';

@Injectable({ providedIn: 'root' })
export class SkillsApiService {
  save(skill: AgentSkill): Observable<AgentSkill> {
    return timer(800).pipe(
      concatMap(() =>
        skillSchema.isValidSync(skill) &&
        !skill.name.toLowerCase().includes('fail')
          ? of<AgentSkill>({ ...skill, syncStatus: 'synced' })
          : throwError(() => new Error('Mock API rejected the skill')),
      ),
    );
  }
}