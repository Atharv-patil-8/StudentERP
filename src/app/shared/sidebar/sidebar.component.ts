import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { PerfectScrollbarModule, PerfectScrollbarConfigInterface } from 'ngx-perfect-scrollbar-portable';

const DEFAULT_CONFIG: PerfectScrollbarConfigInterface = {
  suppressScrollX: true
};

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, PerfectScrollbarModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  isMenuOpen = true; // sidebar visible by default

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

}
