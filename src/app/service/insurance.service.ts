import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Plan } from '../models/plan.model';

@Injectable({
  providedIn: 'root'
})
export class InsuranceService {

  private baseUrl = 'http://localhost:3333';

  constructor(private http: HttpClient) {}

  getAllPlans(): Observable<Plan[]> {
    return this.http.get<Plan[]>(`${this.baseUrl}/plans`);
  }

  getPlanById(planId: number): Observable<Plan[]> {
    return this.http.get<Plan[]>(`${this.baseUrl}/plans?planId=${planId}`);
  }

  bookInsurance(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/bookings`, data);
  }

  bookPlan(data: any) {
  return this.http.post('http://localhost:3333/bookings', data);
}

}
