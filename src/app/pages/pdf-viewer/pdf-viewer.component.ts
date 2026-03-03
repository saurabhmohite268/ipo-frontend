import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SafePipe } from '../../safe.pipe';

@Component({
  selector:'app-pdf-viewer',
  standalone:true,
  imports:[CommonModule,SafePipe],
  templateUrl:'./pdf-viewer.component.html',
  styleUrl:'./pdf-viewer.component.css'
})
export class PdfViewerComponent {

  pdfUrl:any;

  constructor(private route:ActivatedRoute){
    this.route.queryParams.subscribe(params=>{
      this.pdfUrl=params['file'];
    });
  }
}