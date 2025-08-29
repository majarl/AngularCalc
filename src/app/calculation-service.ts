import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CalculationService {
  reg1: string[] = [];
  reg2: string[] = [];
  currentOp: string = "";
  error: string = "";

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

    let r: number = NaN;
    switch (this.currentOp) {
      case "+": {
        r = number1 + number2;
        break;
      }
      case "-": {
        r = number2 - number1;
        break;
      }
      case "*": {
        r = number1 * number2;
        break;
      }
      case "/": {
        r = number2 / number1;
        break;
      }
      default: {
        break;
      }
    }

    this.reg1 = r.toString().split("");
    this.reg2 = [];
    this.currentOp = "";
    this.renderDisplay();
  }

  allClear() {
    this.reg1 = [];
    this.reg2 = [];
    this.currentOp = "";
    this.error = "";
    this.renderDisplay();
  }

  clear() {
    this.reg1 = [];
    this.renderDisplay();
  }

  backSpace() {
    this.reg1.pop();
    this.renderDisplay();
  }

  private renderDisplay() {
    let disp: string[] = [
      this.reg2.join(""),
      this.reg1.join(""),
    ];
    this.renderedDisplay.next(disp);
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


}
