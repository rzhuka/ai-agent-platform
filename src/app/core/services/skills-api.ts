import { Injectable } from '@angular/core';
import { Observable, concatMap, throwError, timer, of } from 'rxjs';
import { AgentSkill } from '../types/skill.types';

@Injectable({ providedIn: 'root' })

export class SkillsApiService {

  save(skill: AgentSkill): Observable<AgentSkill> {
    // timer is setTimeOut to simulate network delay
    return timer(800).pipe(
      concatMap(() =>
        skill.name.toLowerCase().includes('fail')
          ? throwError(() => new Error('Mock API rejected the skill'))
          : of<AgentSkill>({ ...skill, syncStatus: 'synced' }),
      ),
    );
  }
}