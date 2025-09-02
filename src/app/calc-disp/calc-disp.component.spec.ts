import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalcDisp } from './calc-disp.component';

describe('Strimmel', () => {
  let component: CalcDisp;
  let fixture: ComponentFixture<CalcDisp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalcDisp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalcDisp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
