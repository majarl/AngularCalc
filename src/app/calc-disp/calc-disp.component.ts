import { Component, OnInit } from '@angular/core';
import { CalculationService } from '../calculation-service';
import {CalcRemoteService} from '../calc-remote-service';


@Component({
  selector: 'app-calc-disp',
  imports: [
  ],
  templateUrl: './calc-disp.component.html',
  styleUrl: './calc-disp.component.css'
})
export class CalcDisp implements OnInit {
    toDisp: string[] = ["", ""];

    constructor(private calculationService: CalculationService) { }

    ngOnInit(): void {
      this.calculationService.onDisplay$.subscribe(data => {
        this.toDisp = data;
      })
    }

}
