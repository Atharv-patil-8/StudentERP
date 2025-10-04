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
     }
];
