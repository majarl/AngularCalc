import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {BehaviorSubject, Observable} from 'rxjs';

interface CalculationResponse {
  err_msg: string;
  left: string;
  operation: string;
  result: number;
  right: string;
  valid: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class CalcRemoteService {
  url = "http://localhost:3000/calc";

  reg1: string[] = [];
  reg2: string[] = [];
  currentOp: string = "";
  error = "";

  private renderedDisplay: BehaviorSubject<string[]> = new BehaviorSubject(["Ready", "To work"]);
  onDisplay$: Observable<string[]> = this.renderedDisplay.asObservable();

  constructor(private http: HttpClient) { }

  addToReg(token: string) {
    if (this.error !== "") {
      this.reg1 = [];
      this.error = "";
    }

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
    let params = {
      "left": this.reg2.join(""),
      "right": this.reg1.join(""),
      "operation": this.currentOp,
    }

    this.http.get<CalculationResponse>(this.url, {params: params}).subscribe(resp => {
      if (!resp.valid) {
        console.log(resp.err_msg);
        this.reg1 = [resp.err_msg];
        this.error = resp.err_msg;
      } else {
        this.reg1 = resp.result.toString().split("");
        this.reg2 = [];
        this.currentOp = "";
      }
      this.renderDisplay();
    }, err => {
      console.error(err);
      this.reg1 = ["Error", err.toString()];
      this.renderDisplay();
    });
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


}
