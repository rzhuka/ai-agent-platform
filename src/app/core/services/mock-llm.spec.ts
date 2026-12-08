import { TestBed } from '@angular/core/testing';

import { MockLlm } from './mock-llm';

describe('MockLlm', () => {
  let service: MockLlm;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MockLlm);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
