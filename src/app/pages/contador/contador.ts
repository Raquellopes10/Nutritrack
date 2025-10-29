import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-contador',
  imports: [],
  templateUrl: './contador.html',
  styleUrl: './contador.css'
})
export class Contador {
 quantidade = 1;

  incrementar() {
    this.quantidade++;
  }

  decrementar() {
    if (this.quantidade > 1) {
      this.quantidade--;
    }
  }
}
