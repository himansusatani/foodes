import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Menupage2Component } from './menupage2.component';

describe('Menupage2Component', () => {
  let component: Menupage2Component;
  let fixture: ComponentFixture<Menupage2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Menupage2Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Menupage2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
