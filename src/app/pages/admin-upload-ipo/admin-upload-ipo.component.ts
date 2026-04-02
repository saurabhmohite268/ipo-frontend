import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-upload-ipo',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './admin-upload-ipo.component.html',
  styleUrl: './admin-upload-ipo.component.css'
})
export class AdminUploadIpoComponent implements OnInit {

  company = '';
  name = '';
  selectedFile: any;
  uploading = false;
  errorMsg = '';

  ipos: any[] = [];
  editingIpo: any = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadIpos();
  }

  loadIpos() {
    this.http.get<any[]>('https://ipo-backend-qg3n.onrender.com/api/ipos')
      .subscribe(res => this.ipos = res);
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

    if (!this.company.trim()) missing.push("Company name");
    if (!this.name.trim()) missing.push("IPO name");
    if (!this.selectedFile && !this.editingIpo) missing.push("PDF");

    if (missing.length > 0) {
      if (missing.length === 1)
        this.errorMsg = `${missing[0]} is required`;
      else if (missing.length === 2)
        this.errorMsg = `${missing[0]} and ${missing[1]} are required`;
      else
        this.errorMsg = `${missing[0]}, ${missing[1]} and ${missing[2]} are required`;

      return false;
    }

    this.errorMsg = '';
    return true;
  }

  uploadOrUpdate() {

    if (!this.validate()) return;

    const formData = new FormData();
    formData.append('company', this.company);
    formData.append('name', this.name);
    if (this.selectedFile)
      formData.append('pdf', this.selectedFile);

    this.uploading = true;

    const request = this.editingIpo
      ? this.http.put(`https://ipo-backend-qg3n.onrender.com/api/ipos/${this.editingIpo._id}`, formData)
      : this.http.post('https://ipo-backend-qg3n.onrender.com/api/upload-report-ipo', formData);

    request.subscribe({
      next: () => {
        this.resetForm();
        this.loadIpos();
        this.uploading = false;
      },
      error: () => {
        this.errorMsg = "Operation failed";
        this.uploading = false;
      }
    });
  }

  editIpo(ipo: any) {
    this.editingIpo = ipo;
    this.company = ipo.company;
    this.name = ipo.name;
    this.selectedFile = null;
  }

  deleteIpo(id: any) {

    if (!confirm("Are you sure you want to delete this IPO?"))
      return;

    this.http.delete(`https://ipo-backend-qg3n.onrender.com/api/ipos/${id}`)
      .subscribe(() => this.loadIpos());
  }

  resetForm() {
    this.company = '';
    this.name = '';
    this.selectedFile = null;
    this.editingIpo = null;
    this.errorMsg = '';
  }
}