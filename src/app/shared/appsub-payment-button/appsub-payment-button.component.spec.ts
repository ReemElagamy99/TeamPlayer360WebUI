import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AppsubPaymentButtonComponent } from './appsub-payment-button.component';

describe('AppsubPaymentButtonComponent', () => {
  let component: AppsubPaymentButtonComponent;
  let fixture: ComponentFixture<AppsubPaymentButtonComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AppsubPaymentButtonComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AppsubPaymentButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
