import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-forms',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule, MatDialogModule],
  templateUrl: './forms.html',
  styleUrls: ['./forms.css'] 
})
export class Forms {

reservaForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<Forms>
  ) {
    this.reservaForm = this.fb.group({
      data: ['', Validators.required],
      horario: ['', Validators.required],
      numeroPessoas: ['', [Validators.required, Validators.min(1)]],
      nome: ['', Validators.required],
      telefone: ['', [Validators.required, Validators.pattern(/^[0-9]{9,11}$/)]],
    });
  }

  finalizarReserva() {
    if (this.reservaForm.valid) {
      console.log('Reserva confirmada ✅', this.reservaForm.value);
      this.dialogRef.close(this.reservaForm.value); // fecha e envia os dados
    }
  }

  fechar() {
    this.dialogRef.close();
  }
}
