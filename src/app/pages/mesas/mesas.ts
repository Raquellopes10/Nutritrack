import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { Forms } from '../forms/forms';

@Component({
  selector: 'app-mesas',
   template: `<button (click)="abrirReserva()">Abrir Formulário</button>`,
  imports: [MatButtonModule, MatCardModule, FormsModule, CommonModule, RouterModule,],
  templateUrl: './mesas.html',
  styleUrl: './mesas.css'
})
export class Mesas {
constructor(private dialog: MatDialog) {}

  abrirReserva() {
    const dialogRef = this.dialog.open(Forms, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Reserva feita ✅', result);
      }
    });
  }
}
