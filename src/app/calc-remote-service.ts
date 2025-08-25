import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {BehaviorSubject, Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CalcRemoteService {
  url = "http://localhost:3000/calc";

  reg1: string[] = [];
  reg2: string[] = [];
  currentOp: string = "";

  private renderedDisplay: BehaviorSubject<string[]> = new BehaviorSubject(["Ready", "To work"]);
  obsDisplay$: Observable<string[]> = this.renderedDisplay.asObservable();

  constructor(private http: HttpClient) { }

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

  private renderDisplay() {
    let disp: string[] = [
      this.reg2.join(""),
      this.reg1.join(""),
    ];
    this.renderedDisplay.next(disp);
  }

  doRemoteCalc(): Observable<any> {
    let httpParams = new HttpParams();
    httpParams.set("left", this.reg1.join(""));
    httpParams.set("right", this.reg2.join(""));
    httpParams.set("operation", this.currentOp);

    let response = this.http.get(this.url, {params: httpParams});
    console.log("Response: ", response);
    return response;
  }

}
