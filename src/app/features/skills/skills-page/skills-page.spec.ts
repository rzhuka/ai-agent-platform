import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { SkillsPage } from './skills-page';

describe('SkillsPage', () => {
  let fixture: ComponentFixture<SkillsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillsPage],
      providers: [provideTranslateService()],
    }).compileComponents();

    fixture = TestBed.createComponent(SkillsPage);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });
});