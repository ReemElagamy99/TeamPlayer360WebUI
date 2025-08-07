import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FullPaymentButtonComponent } from './full-payment-button.component';

describe('FullPaymentButtonComponent', () => {
  let component: FullPaymentButtonComponent;
  let fixture: ComponentFixture<FullPaymentButtonComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FullPaymentButtonComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FullPaymentButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
