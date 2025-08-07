import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MobileValueCalculatorComponent } from './mobile-value-calculator.component';

describe('MobileValueCalculatorComponent', () => {
  let component: MobileValueCalculatorComponent;
  let fixture: ComponentFixture<MobileValueCalculatorComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MobileValueCalculatorComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MobileValueCalculatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
