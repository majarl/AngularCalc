import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable } from 'rxjs';
import {HistoricCalcs} from './historic-calcs';

@Injectable({
  providedIn: 'root'
})
export class CalculationService {
  public reg1: string[] = [];
  public reg2: string[] = [];
  public currentOp: string = "";
  public error: string = "";

  public renderedDisplay: BehaviorSubject<string[]> = new BehaviorSubject(["Ready", "To work"]);
  public onDisplay$: Observable<string[]> = this.renderedDisplay.asObservable();


  constructor(public history: HistoricCalcs) { }

  public addToReg(token: string) {
    this.reg1.push(token);
    this.renderDisplay();
  }

  public setCurrentOp(op: string) {
    this.currentOp = op;
    this.reg2 = this.reg1;
    this.reg1 = [];
    this.renderDisplay();
  }

  public doCalc() {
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

    let logEntry: string = `Local result: ${number1} ${this.currentOp} ${number2} = ${r}`;
    this.history.addLogItem(logEntry);

    this.reg1 = r.toString().split("");
    this.reg2 = [];
    this.currentOp = "";
    this.renderDisplay();
  }

  public allClear() {
    this.reg1 = [];
    this.reg2 = [];
    this.currentOp = "";
    this.error = "";
    this.renderDisplay();
  }

  public clear() {
    this.reg1 = [];
    this.renderDisplay();
  }

  public backSpace() {
    this.reg1.pop();
    this.renderDisplay();
  }

  public renderDisplay() {
    let disp: string[] = [
      this.reg2.join(""),
      this.reg1.join(""),
    ];
    this.renderedDisplay.next(disp);
  }


  public convertToNumber(reg: string[]): number {
    let nString = reg.join('');
    let n: number = Number(nString);
    if (isNaN(n)) {
      return 0.0;
    } else {
      return n;
    }
  }

  public logState() {
    console.log('Calculation Service:');
    console.log("reg1: ", this.reg1);
    console.log("reg2: ", this.reg2);
    console.log("operation: ", this.currentOp);
  }


}
