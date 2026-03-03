import { Routes } from '@angular/router';

import { DashboardComponent } from './layout/dashboard/dashboard.component';
import { EquityReportsComponent } from './pages/equity-reports/equity-reports.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { IpoDashboardComponent } from './pages/ipo-dashboard/ipo-dashboard.component';
import { HomeComponent } from './pages/home/home.component';

export const routes = [

{
  path:'home',
  component:DashboardComponent,
  children:[
    { path:'', component:HomeComponent },
    { path:'ipo', component:IpoDashboardComponent },
    { path:'equity', component:EquityReportsComponent },
    { path:'about', component:AboutComponent },
    { path:'contact', component:ContactComponent },
    {
  path: 'admin/equity',
  loadComponent: () =>
    import('./pages/admin-upload/admin-upload.component')
      .then(m => m.AdminUploadComponent)
},
{
  path: 'admin/ipo',
  loadComponent: () =>
    import('./pages/admin-upload-ipo/admin-upload-ipo.component')
      .then(m => m.AdminUploadIpoComponent)
},
  ]
},

{ path:'**', redirectTo:'home' }

];
