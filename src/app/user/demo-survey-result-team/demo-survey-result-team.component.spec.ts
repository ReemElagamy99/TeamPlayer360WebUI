import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DemoSurveyResultTeamComponent } from './demo-survey-result-team.component';

describe('DemoSurveyResultTeamComponent', () => {
  let component: DemoSurveyResultTeamComponent;
  let fixture: ComponentFixture<DemoSurveyResultTeamComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DemoSurveyResultTeamComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DemoSurveyResultTeamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
