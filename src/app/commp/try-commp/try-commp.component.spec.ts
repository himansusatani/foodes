import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TryCommpComponent } from './try-commp.component';

describe('TryCommpComponent', () => {
  let component: TryCommpComponent;
  let fixture: ComponentFixture<TryCommpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TryCommpComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TryCommpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
