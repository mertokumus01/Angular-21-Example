import { Injectable, signal, computed } from '@angular/core';
import { Urun } from './models/urun';

@Injectable({
  providedIn: 'root',
})
export class Marketservice {
  urunler = signal<Urun[]>([
    { isim: 'Laptop', fiyat: 500 },
    { isim: 'Masa', fiyat: 250 },
    { isim: 'Sehpa', fiyat: 300 },
  ]);
  sepet = signal<Urun[]>([]);

  toplam = computed(() => this.sepet().reduce((topla, urun) => topla + urun.fiyat, 0));

  sepeteEkle(urun: Urun) {
    this.sepet.update((sepet) => [...sepet, { ...urun }]);
    this.urunler.update((urunler) =>
      urunler.map((u) => (u.isim === urun.isim ? { ...u, eklendi: true } : u)),
    );
  }
  sepettenUrunCikar(urun: Urun) {
    this.sepet.update((sepet) => sepet.filter((u) => u.isim !== urun.isim));
    this.urunler.update((urunler) =>
      urunler.map((u) => (u.isim === urun.isim ? { ...u, eklendi: false } : u)),
    );
  }
}
