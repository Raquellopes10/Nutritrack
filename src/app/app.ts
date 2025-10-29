import { HttpClient } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterModule } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';





import { Logar } from './logar';
import { Prato } from './pages/prato/prato';
import { Toolbar } from './pages/toolbar/toolbar';
import { CardapioItem } from './pages/cardapio-item/cardapio-item';
import { Cardapio } from './pages/cardapio/cardapio';
import { Categoria } from './pages/categoria/categoria';
import { PedidoStatus } from './pages/pedido-status/pedido-status';
import { Sacola } from './pages/sacola/sacola';








@Component({
  selector: 'app-root',
  standalone:true,
  
  imports: [RouterOutlet, MatIconModule, MatSidenavModule,
      RouterModule,
       ],
  providers:[Logar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('restaurante-app');
}
