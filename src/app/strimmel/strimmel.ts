import { Component, OnInit } from '@angular/core';
import { CalculationService } from '../calculation-service';


@Component({
  selector: 'app-strimmel',
  imports: [
  ],
  templateUrl: './strimmel.html',
  styleUrl: './strimmel.css'
})
export class Strimmel implements OnInit {
    toDisp: string[] = ["", ""];

    constructor(private calculationService: CalculationService) { }

    ngOnInit(): void {
      this.calculationService.obsDisplay$.subscribe(data => {
        this.toDisp = data;
      })
    }

}
