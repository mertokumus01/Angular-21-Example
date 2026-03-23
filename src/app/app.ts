import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Urunler } from './market/urunler/urunler';
import { Sepet } from './market/sepet/sepet';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, Urunler, Sepet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  closeClick = false;

  closeClickOn() {
    this.closeClick = true;
    console.log(this.closeClick+":  true");
  }
  closeClickOff() {
    this.closeClick = false;
    console.log(this.closeClick);
  }
}
