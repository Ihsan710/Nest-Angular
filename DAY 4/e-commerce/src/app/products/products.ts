import { Component } from '@angular/core';
import { Cards } from "../cards/cards";

@Component({
  selector: 'app-products',
  imports: [Cards],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {}
