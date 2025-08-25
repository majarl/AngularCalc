import { TestBed } from '@angular/core/testing';

import { CalcRemoteService } from './calc-remote-service';

describe('CalcRemoteService', () => {
  let service: CalcRemoteService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalcRemoteService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
