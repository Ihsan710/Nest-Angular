import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Home } from "./home/home";
import { Districts } from './districts/districts';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Home, Districts],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('koya mon');
}
