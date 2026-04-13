import { Routes } from '@angular/router';
import { Home } from './home/home';
import { MyCounterComponent } from './counter/counter.component';

export const routes: Routes = [
  { path: '', component: Home },
  { path : 'counter', component: MyCounterComponent }
];
