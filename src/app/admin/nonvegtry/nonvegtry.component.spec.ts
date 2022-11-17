import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NonvegtryComponent } from './nonvegtry.component';

describe('NonvegtryComponent', () => {
  let component: NonvegtryComponent;
  let fixture: ComponentFixture<NonvegtryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NonvegtryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NonvegtryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
