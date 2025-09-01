import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable, of} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HistoricCalcs {
  public readonly title = "Hisory here";

  public listOfLogs: string[] = [
    "One item",
    "Another item",
    "A third item",
  ];


  getListOfLogs(): string[] {
    return this.listOfLogs;
  }

  getAsObserverable(): Observable<string[]> {
    return of(this.listOfLogs);
  }

  public addLogItem(logItem: string) {
    this.listOfLogs.push(logItem);
  }


}
