import { Routes } from '@angular/router';
import {App} from './app';
import {InfoCalc} from './info-calc/info-calc';

export const routes: Routes = [
  { path: '', component: App },
  { path: 'info', component: InfoCalc }
];
