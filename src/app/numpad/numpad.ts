import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import { CalculationService } from '../calculation-service';

@Component({
  selector: 'app-numpad',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './numpad.html',
  styleUrl: './numpad.css'
})
export class Numpad {

  constructor(private calculationService: CalculationService,
              private formBuilder: FormBuilder) {
  }

  onClicking(val: string) {
    this.calculationService.addToReg(val);
  }

  prepareOperation(operation: string) {
    this.calculationService.setCurrentOp(operation);
    this.calculationService.logState();
  }

  calc() {
    this.calculationService.doCalc();
    this.calculationService.logState();
  }


}
