import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Success } from './components/success/success';
import { Payment } from './components/payment/payment';
import { Questions } from './components/questions/questions';
import { Plans } from './components/plans/plans';
import { About } from './components/about/about';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'plans', component: Plans },
  { path: 'questions/:planId', component: Questions },
  { path: 'payment', component: Payment },
  { path: 'success', component: Success },
  { path: '**', redirectTo: 'home' }
];

