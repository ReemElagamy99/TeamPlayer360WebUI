import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PurchaseDemoQuestionnaireComponent } from './purchase-demo-questionnaire.component';

describe('PurchaseDemoQuestionnaireComponent', () => {
  let component: PurchaseDemoQuestionnaireComponent;
  let fixture: ComponentFixture<PurchaseDemoQuestionnaireComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PurchaseDemoQuestionnaireComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PurchaseDemoQuestionnaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
