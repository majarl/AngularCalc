import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Strimmel } from './strimmel';

describe('Strimmel', () => {
  let component: Strimmel;
  let fixture: ComponentFixture<Strimmel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Strimmel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Strimmel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
