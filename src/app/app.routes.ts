import { Routes } from '@angular/router';
import {App} from './app';
import {InfoCalc} from './info-calc/info-calc';
import {CalcComponent} from './calc-component/calc-component';

export const routes: Routes = [
  { path: '', component: CalcComponent },
  { path: 'info', component: InfoCalc }
];
