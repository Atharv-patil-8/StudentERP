import { Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard/dashboard.component";

export const EXAMINATION_ROUTES: Routes = [
    {path:'',redirectTo:'dashboard', pathMatch:"full"},
    {path:'dashboard',component:DashboardComponent}
];
