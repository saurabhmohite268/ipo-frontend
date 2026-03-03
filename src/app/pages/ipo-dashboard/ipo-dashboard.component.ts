import { Component,OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { SafePipe } from "../../safe.pipe";
import { CommonModule } from '@angular/common';

@Component({
  selector:'app-ipo-dashboard',
  templateUrl:'./ipo-dashboard.component.html',
  styleUrl:'./ipo-dashboard.component.css',
  imports: [CommonModule, SafePipe]
})
export class IpoDashboardComponent implements OnInit{
reports:any[]=[];
  selectedPdf:string|null=null;

  constructor(private api:ApiService){}

  ngOnInit(){
    this.api.getIPOs().subscribe((data:any)=>{
      console.log(data);
      this.reports=data;
    });
  }

  openPdf(url:string){
    this.selectedPdf=url;
  }

  closeViewer(){
    this.selectedPdf=null;
  }
}