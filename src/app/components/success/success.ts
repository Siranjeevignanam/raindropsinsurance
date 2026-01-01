import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-success',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './success.html'
})
export class Success{

  constructor(private router: Router) {}

  goHome() {
    this.router.navigate(['/home']);
  }

  goPlans() {
    this.router.navigate(['/plans']);
  }
}
