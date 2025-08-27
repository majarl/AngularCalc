import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CalculationService {
  reg1: string[] = [];
  reg2: string[] = [];
  currentOp: string = "";

  private renderedDisplay: BehaviorSubject<string[]> = new BehaviorSubject(["Ready", "To work"]);
  onDisplay$: Observable<string[]> = this.renderedDisplay.asObservable();


  constructor() { }

  addToReg(token: string) {
    this.reg1.push(token);
    this.renderDisplay();
  }

  setCurrentOp(op: string) {
    this.currentOp = op;
    this.reg2 = this.reg1;
    this.reg1 = [];
    this.renderDisplay();
  }

  doCalc() {
    let number1 = this.convertToNumber(this.reg1);
    let number2 = this.convertToNumber(this.reg2);

    switch (this.currentOp) {
      case "+": {
        let r: number = number1 + number2;
        this.reg1 = r.toString().split("");
        this.reg2 = [];
        this.currentOp = "";
        this.renderDisplay();
        break;
      }
      default: {
        break;
      }
    }
  }

  private convertToNumber(reg: string[]): number {
    let nString = reg.join('');
    let n: number = Number(nString);
    if (isNaN(n)) {
      return 0.0;
    } else {
      return n;
    }
  }

  logState() {
    console.log('Calculation Service:');
    console.log("reg1: ", this.reg1);
    console.log("reg2: ", this.reg2);
    console.log("operation: ", this.currentOp);
  }

  private renderDisplay() {
    console.log("renderDisplay");
    let disp: string[] = [
      this.reg2.join(""),
      this.reg1.join(""),
    ];
    this.renderedDisplay.next(disp);
  }


}
