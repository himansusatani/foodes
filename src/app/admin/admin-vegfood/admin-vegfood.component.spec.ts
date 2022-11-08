import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminVegfoodComponent } from './admin-vegfood.component';

describe('AdminVegfoodComponent', () => {
  let component: AdminVegfoodComponent;
  let fixture: ComponentFixture<AdminVegfoodComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminVegfoodComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminVegfoodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
