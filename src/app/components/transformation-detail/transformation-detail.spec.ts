import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransformationDetail } from './transformation-detail';

describe('TransformationDetail', () => {
  let component: TransformationDetail;
  let fixture: ComponentFixture<TransformationDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransformationDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TransformationDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
