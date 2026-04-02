import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { SafePipe } from '../../safe.pipe';


@Component({
  selector:'app-equity-reports',
  standalone:true,
  imports: [CommonModule, SafePipe],
  templateUrl:'./equity-reports.component.html',
  styleUrl:'./equity-reports.component.css'
})
export class EquityReportsComponent implements OnInit{

  reports:any[]=[];
  selectedPdf:string|null=null;

  constructor(private api:ApiService){}

  ngOnInit(){
    this.api.getReports().subscribe((data:any)=>{
      console.log(data);
      this.reports=data;
    });
  }

  openPdf(url:string){
    this.selectedPdf = url; 
  }

  closeViewer(){
    this.selectedPdf=null;
  }
}