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

  numberRegister1: string[] = [];
  numberRegister2: string[] = [];
  currentOperation: string = "";

  constructor() {
  }

  onClicking(val: string) {
    this.numberRegister1.push(val)
    console.log("Typed: ", val, this.numberRegister1);
  }

  prepareOperation(operation: string) {
    this.numberRegister2 = this.numberRegister1;
    this.numberRegister1 = [];
    this.currentOperation = operation;
  }

  calc() {
    console.log("Calculate: ");
    console.log("numberRegister1", this.numberRegister1);
    console.log("numberRegister2", this.numberRegister2);
    console.log("operation", this.currentOperation);
  }

 
}
