import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { SkillsStore } from '../store/skills.store';
import { Toast } from '../../../shared/ui/toast/toast';

@Component({
  selector: 'app-skills-page',
  imports: [ReactiveFormsModule, Toast],
  templateUrl: './skills-page.html',
  styleUrl: './skills-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsPage {
  protected readonly store = inject(SkillsStore);

  protected readonly form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    enabled: new FormControl(true, { nonNullable: true }),
    instructions: new FormArray([this.newInstruction()]),
  });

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

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { name, enabled, instructions } = this.form.getRawValue();
    this.store.addSkill({
      name: name.trim(),
      enabled,
      instructions: instructions
        .map((line) => line.trim())
        .filter(Boolean)
        .join('\n'),
    });

    this.form.controls.name.reset();
    this.form.controls.enabled.setValue(true);
    this.instructions.clear();
    this.addInstruction();
  }

  private newInstruction(): FormControl<string> {
    return new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    });
  }
}