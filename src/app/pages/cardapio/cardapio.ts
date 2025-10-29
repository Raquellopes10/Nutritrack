import { Component } from '@angular/core';
import { CardapioItem } from '../cardapio-item/cardapio-item';
import { Toolbar } from '../toolbar/toolbar';
import { Categoria } from '../categoria/categoria';
import { CommonModule } from '@angular/common';

import { Filtro } from '../filtro/filtro';

@Component({
  selector: 'app-cardapio',
  standalone: true,
  imports: [ CardapioItem, Toolbar, Filtro, Categoria, CommonModule],
  templateUrl: './cardapio.html',
  styleUrls: ['./cardapio.css']
})
export class Cardapio {


mostrarFiltros = true;

toggleFiltros() {
  this.mostrarFiltros = !this.mostrarFiltros;
}
}
