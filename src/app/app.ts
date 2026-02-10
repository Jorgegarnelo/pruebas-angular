import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Items } from "./components/items/items";
import { Total } from "./components/total/total";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Items, Total],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('shopping-list');
  protected readonly saludo = 'Hola, buenas tardes';

}
