import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-upload',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './admin-upload.component.html',
  styleUrl: './admin-upload.component.css'
})
export class AdminUploadComponent implements OnInit {

  company = '';
  name = '';
  selectedFile: any;

  errorMsg = '';
  reports: any[] = [];
  editingReport: any = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadReports();
  }

  loadReports() {
    this.http.get<any[]>('https://ipo-backend-qg3n.onrender.com/api/reports')
      .subscribe(res => this.reports = res);
  }

  onFileChange(event: any) {

  const file = event.target.files[0];

  if (!file) return;

  if (file.type !== 'application/pdf') {
    this.errorMsg = "Only PDF files are allowed";
    this.selectedFile = null;
    return;
  }

  this.errorMsg = '';
  this.selectedFile = file;
}

  validate() {

  let missing: string[] = [];

  if (!this.company.trim()) {
    missing.push("Company name");
  }

  if (!this.name.trim()) {
    missing.push("Report name");
  }

  if (!this.selectedFile && !this.editingReport) {
    missing.push("PDF");
  }

  if (missing.length > 0) {

    if (missing.length === 1) {
      this.errorMsg = `${missing[0]} is required`;
    }
    else if (missing.length === 2) {
      this.errorMsg = `${missing[0]} and ${missing[1]} are required`;
    }
    else {
      this.errorMsg =
        `${missing[0]}, ${missing[1]} and ${missing[2]} are required`;
    }

    return false;
  }

  this.errorMsg = '';
  return true;
}

  uploadReport() {

    if (!this.validate()) return;

    const formData = new FormData();
    formData.append('company', this.company);
    formData.append('name', this.name);
    formData.append('pdf', this.selectedFile);

    this.http.post('https://ipo-backend-qg3n.onrender.com/api/upload-report', formData)
      .subscribe(() => {
        this.resetForm();
        this.loadReports();
      });
  }

  editReport(report: any) {
    this.editingReport = report;
    this.company = report.company;
    this.name = report.name;
  }

  updateReport() {

    if (!this.validate()) return;

    const formData = new FormData();
    formData.append('company', this.company);
    formData.append('name', this.name);

    if (this.selectedFile) {
      formData.append('pdf', this.selectedFile);
    }

    this.http.put(
      `https://ipo-backend-qg3n.onrender.com/api/reports/${this.editingReport._id}`,
      formData
    ).subscribe(() => {
      this.resetForm();
      this.loadReports();
    });
  }

  deleteReport(id: any) {
    if (!confirm("Are you sure?")) return;

    this.http.delete(`https://ipo-backend-qg3n.onrender.com/api/reports/${id}`)
      .subscribe(() => this.loadReports());
  }

  resetForm() {
    this.company = '';
    this.name = '';
    this.selectedFile = null;
    this.editingReport = null;
    this.errorMsg = '';
  }
}