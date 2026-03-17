import { TestBed } from '@angular/core/testing';

import { SnackBar2Service } from './snack-bar2.service';

describe('SnackBar2Service', () => {
  let service: SnackBar2Service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SnackBar2Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
