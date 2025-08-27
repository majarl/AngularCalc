import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import { CalculationService } from '../calculation-service';
import {CalcRemoteService} from '../calc-remote-service';

@Component({
  selector: 'app-numpad',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './numpad.html',
  styleUrl: './numpad.css'
})
export class Numpad {

  constructor(private calculationService: CalcRemoteService) {
  }

  onClicking(val: string) {
    this.calculationService.addToReg(val);
  }

  prepareOperation(operation: string) {
    this.calculationService.setCurrentOp(operation);
  }

  calc() {
    this.calculationService.doRemoteCalc();
    // this.calculationService.testConnection();
  }


}
