import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AppSurveyResultTeamComponent } from './app-survey-result-team.component';

describe('AppSurveyResultTeamComponent', () => {
  let component: AppSurveyResultTeamComponent;
  let fixture: ComponentFixture<AppSurveyResultTeamComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AppSurveyResultTeamComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AppSurveyResultTeamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
