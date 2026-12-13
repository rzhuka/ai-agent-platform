import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidatorFn,
} from '@angular/forms';
import { SkillsStore } from '../store/skills.store';
import { SKILL_PRIORITIES , SkillPriority } from '../../../core/types/skill.types';
import { TranslatePipe } from '@ngx-translate/core';

import { Toast } from '../../../shared/ui/toast/toast';

const minTrimmed =
  (min: number): ValidatorFn =>
  (control) =>
    String(control.value ?? '').trim().length >= min
      ? null
      : { minTrimmed: true };

@Component({
  selector: 'app-skills-page',
  imports: [ReactiveFormsModule, Toast, TranslatePipe],
  templateUrl: './skills-page.html',
  styleUrl: './skills-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsPage {
  protected readonly store = inject(SkillsStore);
  protected readonly priorities = SKILL_PRIORITIES;
  protected readonly form = new FormGroup({
    name: new FormControl('', {
  nonNullable: true,
  validators: [minTrimmed(3)],
}),
    enabled: new FormControl(true, { nonNullable: true }),
    priority: new FormControl<SkillPriority>('medium', { nonNullable: true }),
    instructions: new FormArray([this.newInstruction()]),
  });
private readonly nameInput =
  viewChild.required<ElementRef<HTMLInputElement>>('nameInput');

  protected get instructions(): FormArray<FormControl<string>> {
    return this.form.controls.instructions;
  }

  protected addInstruction(): void {
    this.instructions.push(this.newInstruction());
  }

  protected removeInstruction(index: number): void {
    if (this.instructions.length > 1) {
      this.instructions.removeAt(index);
    }
  }
protected dismissToast(): void {
  this.store.clearError();
  this.nameInput().nativeElement.focus();
}
  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    
    const { name, enabled, priority, instructions } = this.form.getRawValue();
this.store.addSkill({
  name: name.trim(),
  enabled,
  priority,
  instructions: instructions.map((line) => line.trim()).filter(Boolean),
});
    this.form.controls.name.reset();
    this.form.controls.enabled.setValue(true);
    this.form.controls.priority.setValue('medium')
    this.instructions.clear();
    this.addInstruction();
     this.instructions.markAsUntouched();
  }

 private newInstruction(): FormControl<string> {
  return new FormControl('', {
    nonNullable: true,
    validators: [minTrimmed(1)],
  });
}
}