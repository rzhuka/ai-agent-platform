import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkillsPage } from './skills-page';
import { provideTranslateService } from '@ngx-translate/core';

await TestBed.configureTestingModule({
  imports: [SkillsPage], 
  providers: [provideTranslateService()],
}).compileComponents();

describe('SkillsPage', () => {
  let component: SkillsPage;
  let fixture: ComponentFixture<SkillsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillsPage],
    }).compileComponents();

    fixture = TestBed.createComponent(SkillsPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
