import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RenewalPaymentButtonComponent } from './renewal-payment-button.component';

describe('RenewalPaymentButtonComponent', () => {
  let component: RenewalPaymentButtonComponent;
  let fixture: ComponentFixture<RenewalPaymentButtonComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RenewalPaymentButtonComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RenewalPaymentButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
