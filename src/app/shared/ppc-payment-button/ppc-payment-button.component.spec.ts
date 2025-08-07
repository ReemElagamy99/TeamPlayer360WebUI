import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { PpcPaymentButtonComponent } from './ppc-payment-button.component';

describe('PpcPaymentButtonComponent', () => {
  let component: PpcPaymentButtonComponent;
  let fixture: ComponentFixture<PpcPaymentButtonComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PpcPaymentButtonComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PpcPaymentButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
