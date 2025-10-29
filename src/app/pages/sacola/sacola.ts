import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { PedidoStatus } from '../pedido-status/pedido-status';
import { Toolbar } from '../toolbar/toolbar';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Contador } from '../contador/contador';

import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-sacola',
   standalone: true, // 🔹 importante
  imports: [PedidoStatus, Toolbar, Contador, RouterModule, 
    MatButtonModule, MatCardModule, CommonModule,
  ],
  templateUrl: './sacola.html',
  styleUrls: ['./sacola.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class Sacola {

}

