import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WhatsYourImComponent } from './whats-your-im.component';

describe('WhatsYourImComponent', () => {
  let component: WhatsYourImComponent;
  let fixture: ComponentFixture<WhatsYourImComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WhatsYourImComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WhatsYourImComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
