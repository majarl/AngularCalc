import { Component } from '@angular/core';
import {CalcDisp} from '../calc-disp/calc-disp.component';
import {Numpad} from '../numpad/numpad';

@Component({
  selector: 'app-calc-component',
  imports: [
    CalcDisp,
    Numpad
  ],
  templateUrl: './calc-component.html',
  styleUrl: './calc-component.css'
})
export class CalcComponent {

}
