import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable, of} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CalculationService {
  reg1: string[] = [];
  reg2: string[] = [];
  currentOp: string = "";

  private renderedDisplay: BehaviorSubject<string> = new BehaviorSubject("Hello");
  obsDisplay$: Observable<string> = this.renderedDisplay.asObservable();


  constructor() { }

  addToReg(token: string) {
    this.reg1.push(token);
    this.renderedDisplay.next(token);
  }

  setCurrentOp(op: string) {
    this.currentOp = op;
    this.reg2 = this.reg1;
    this.reg1 = [];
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

  getRegister1(): Observable<string[]> {
    return of(this.reg1)
  }

}
