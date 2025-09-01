import {Component, OnInit} from '@angular/core';
import {HistoricCalcs} from '../historic-calcs';
import {Observable} from 'rxjs';
import {AsyncPipe} from '@angular/common';

@Component({
  selector: 'app-info-calc',
  imports: [
    AsyncPipe
  ],
  templateUrl: './info-calc.html',
  styleUrl: './info-calc.css'
})
export class InfoCalc implements OnInit {

  title = "TODO";
  public logListSimple: string[] = ["Hello"];
  public logListObs$!: Observable<string[]>;

  constructor(private history: HistoricCalcs) { }

  addEntry() {
    this.history.addLogItem("I am a log item");
  }

  ngOnInit(): void {
    this.logListSimple = this.history.getListOfLogs();
    this.logListObs$ = this.history.getAsObserverable();
  }
}
