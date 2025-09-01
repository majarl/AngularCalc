import { TestBed } from '@angular/core/testing';

import { HistoricCalcs } from './historic-calcs';

describe('HistoricCalcs', () => {
  let service: HistoricCalcs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HistoricCalcs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
