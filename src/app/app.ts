import { Component, signal } from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {Strimmel} from './strimmel/strimmel';
import {Numpad} from './numpad/numpad';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Strimmel, Numpad, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Calculator');
}
