import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoCalc } from './info-calc';

describe('InfoCalc', () => {
  let component: InfoCalc;
  let fixture: ComponentFixture<InfoCalc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InfoCalc]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfoCalc);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
