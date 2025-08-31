import { Component } from '@angular/core';
import {Strimmel} from '../strimmel/strimmel';
import {Numpad} from '../numpad/numpad';

@Component({
  selector: 'app-calc-component',
  imports: [
    Strimmel,
    Numpad
  ],
  templateUrl: './calc-component.html',
  styleUrl: './calc-component.css'
})
export class CalcComponent {

}
