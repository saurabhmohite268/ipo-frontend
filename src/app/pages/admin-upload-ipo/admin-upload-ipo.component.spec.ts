import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminUploadIpoComponent } from './admin-upload-ipo.component';

describe('AdminUploadIpoComponent', () => {
  let component: AdminUploadIpoComponent;
  let fixture: ComponentFixture<AdminUploadIpoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminUploadIpoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminUploadIpoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
