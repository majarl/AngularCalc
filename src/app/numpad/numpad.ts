import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-numpad',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './numpad.html',
  styleUrl: './numpad.css'
})
export class Numpad {

  numpadForm: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.numpadForm = formBuilder.group({
      button0: [false],
      button1: [false],
      button2: [false],
      button3: [false],
      button4: [false],
      button5: [false],
      button6: [false],
      button7: [false],
      button8: [false],
      button9: [false],
    });
  }

  onClicking(val: number) {
    console.log("Typed: ", val);
  }

}
