import { Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { EnrollmentComponent } from "./enrollment/enrollment.component";

export const ADMISSION_ROUTES: Routes = [
    {path:'',redirectTo:'dashboard', pathMatch:"full"},
    {path:'dashboard',component:DashboardComponent},
    {path:'enrollment',component:EnrollmentComponent}
];
