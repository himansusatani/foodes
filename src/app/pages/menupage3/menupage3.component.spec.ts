import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Menupage3Component } from './menupage3.component';

describe('Menupage3Component', () => {
  let component: Menupage3Component;
  let fixture: ComponentFixture<Menupage3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Menupage3Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Menupage3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
