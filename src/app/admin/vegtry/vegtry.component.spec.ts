import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VegtryComponent } from './vegtry.component';

describe('VegtryComponent', () => {
  let component: VegtryComponent;
  let fixture: ComponentFixture<VegtryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VegtryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VegtryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
