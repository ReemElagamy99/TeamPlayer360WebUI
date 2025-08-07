import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SurveyResultTeamComponent } from './survey-result-team.component';

describe('SurveyResultTeamComponent', () => {
  let component: SurveyResultTeamComponent;
  let fixture: ComponentFixture<SurveyResultTeamComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SurveyResultTeamComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SurveyResultTeamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
