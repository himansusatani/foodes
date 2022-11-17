import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankPayComponent } from './bank-pay.component';

describe('BankPayComponent', () => {
  let component: BankPayComponent;
  let fixture: ComponentFixture<BankPayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BankPayComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BankPayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
