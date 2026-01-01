import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { InsuranceService } from '../../service/insurance.service';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.html'
})
export class Payment implements OnInit {

  // Booking data received from Questions page
  bookingData: any;

  // Payment fields
  paymentMode: string = '';
  cardNumber: string = '';
  paymentFreq: string = 'yearly';

  constructor(
    private router: Router,
    private insuranceService: InsuranceService
  ) {}

  ngOnInit(): void {
    // Read navigation state
    this.bookingData = history.state.bookingData;

    // Safety check: if page refreshed or accessed directly
    if (!this.bookingData) {
      this.router.navigate(['/plans']);
    }
  }

  payNow(): void {
    const payload = {
      ...this.bookingData,
      paymentMode: this.paymentMode,
      cardNumber: this.cardNumber,
      paymentFreq: this.paymentFreq
    };

    console.log('Final Payload:', payload);

    this.insuranceService.bookPlan(payload).subscribe({
      next: () => {
        this.router.navigate(['/success']);
      },
      error: (err) => {
        console.error('Payment failed', err);
      }
    });
  }
}
