import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { STUDENT_ROUTES } from './components/student/student.routes';

export const routes: Routes = [
     { path: '', redirectTo: 'login', pathMatch: "full" },
     { path: 'login', component: LoginComponent },

     {
          path: 'student', loadComponent: () => import('./components/student/landing/landing.component').then(m => m.LandingComponent),
          loadChildren: () => import('./components/student/student.routes').then(m => m.STUDENT_ROUTES)
     },

     {
          path: 'admission', loadComponent: () => import('./components/admission/landing/landing.component').then(m => m.LandingComponent),
          loadChildren: () => import('./components/admission/admission.routes').then(m => m.ADMISSION_ROUTES)
     },

     {
          path: 'examination', loadComponent: () => import('./components/examination/landing/landing.component').then(m => m.LandingComponent),
          loadChildren: () => import('./components/examination/examination.routes').then(m => m.EXAMINATION_ROUTES)
     },

     {
          path: 'fee_management', loadComponent: () => import('./components/fee_management/landing/landing.component').then(m => m.LandingComponent),
          loadChildren: () => import('./components/fee_management/fee_management.routes').then(m => m.FEE_MANAGEMENT_ROUTES)
     },

     {
          path: 'hostel_management', loadComponent: () => import('./components/hostel_management/landing/landing.component').then(m => m.LandingComponent),
          loadChildren: () => import('./components/hostel_management/hostel_management.routes').then(m => m.HOSTEL_MANAGEMENT_ROUTES)
     },

     {
          path: 'library_management', loadComponent: () => import('./components/library_management/landing/landing.component').then(m => m.LandingComponent),
          loadChildren: () => import('./components/library_management/library_management.routes').then(m => m.LIBRARY_MANAGEMENT_ROUTES)
     }

     
];
