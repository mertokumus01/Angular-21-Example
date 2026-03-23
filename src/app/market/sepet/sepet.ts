import { Component, inject } from '@angular/core';
import { Marketservice } from '../marketservice';

@Component({
  selector: 'app-sepet',
  imports: [],
  templateUrl: './sepet.html',
  styleUrl: './sepet.css',
})
export class Sepet {
  marketservis = inject(Marketservice);
}
