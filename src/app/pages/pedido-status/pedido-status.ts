import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-pedido-status',
  imports: [],
  templateUrl: './pedido-status.html',
  styleUrl: './pedido-status.css'
})
export class PedidoStatus {
  @Input() status: 'andamento' | 'finalizado' = 'andamento';

}
