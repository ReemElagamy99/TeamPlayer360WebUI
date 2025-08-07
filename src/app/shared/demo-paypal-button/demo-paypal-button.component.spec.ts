import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DemoPaypalButtonComponent } from './demo-paypal-button.component';

describe('DemoPaypalButtonComponent', () => {
  let component: DemoPaypalButtonComponent;
  let fixture: ComponentFixture<DemoPaypalButtonComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DemoPaypalButtonComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DemoPaypalButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
