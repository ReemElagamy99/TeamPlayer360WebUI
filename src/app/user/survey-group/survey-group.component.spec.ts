import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SurveyGroupComponent } from './survey-group.component';

describe('SurveyGroupComponent', () => {
  let component: SurveyGroupComponent;
  let fixture: ComponentFixture<SurveyGroupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SurveyGroupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SurveyGroupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
