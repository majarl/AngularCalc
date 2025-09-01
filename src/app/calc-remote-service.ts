import { Injectable } from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {CalculationService} from './calculation-service';
import {HistoricCalcs} from './historic-calcs';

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
export class CalcRemoteService extends CalculationService {
  url = "http://localhost:3000/calc";

  constructor(private http: HttpClient, public override history: HistoricCalcs) {
    super(history);
  }

  public override addToReg(token: string) {
    if (this.error !== "") {
      this.reg1 = [];
      this.error = "";
    }

    this.reg1.push(token);
    this.renderDisplay();
  }

  protected handleResponse(resp: CalculationResponse) {
    if (!resp.valid) {
      console.log(resp.err_msg);
      this.reg1 = [resp.err_msg];
      this.error = resp.err_msg;
    } else {
      this.reg1 = resp.result.toString().split("");
      this.reg2 = [];
      this.currentOp = "";
    }
    this.history.addLogItem(`Remote result: ${resp.left} ${resp.operation} ${resp.right} = ${resp.result}`);
    this.renderDisplay();
  }

  public override doCalc() {
    let params = {
      "left": this.reg2.join(""),
      "right": this.reg1.join(""),
      "operation": this.currentOp,
    }

    this.http
      .get<CalculationResponse>(this.url, {params: params})
      .subscribe({
        next: (resp: CalculationResponse) => {
            console.log("Ok: ", resp);
            this.handleResponse(resp);
          },
        error: (err: CalculationResponse) => {
            console.log("ERROR 💣:", err);
          },
        complete: () => {
            console.log("Calculation complete");
          }
      });
  }
}
