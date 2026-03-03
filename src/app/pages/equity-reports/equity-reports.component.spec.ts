import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquityReportsComponent } from './equity-reports.component';

describe('EquityReportsComponent', () => {
  let component: EquityReportsComponent;
  let fixture: ComponentFixture<EquityReportsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EquityReportsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EquityReportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
