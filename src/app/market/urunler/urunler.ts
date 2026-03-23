import { Component, inject } from '@angular/core';
import { Marketservice } from '../marketservice';

@Component({
  selector: 'app-urunler',
  imports: [],
  templateUrl: './urunler.html',
  styleUrl: './urunler.css',
})
export class Urunler {
  marketServis = inject(Marketservice);
}
