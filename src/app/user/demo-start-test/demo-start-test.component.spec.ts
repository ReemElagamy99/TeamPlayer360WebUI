import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DemoStartTestComponent } from './demo-start-test.component';

describe('DemoStartTestComponent', () => {
  let component: DemoStartTestComponent;
  let fixture: ComponentFixture<DemoStartTestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DemoStartTestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DemoStartTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
