import { Component } from '@angular/core';
import { Mesas } from '../mesas/mesas';
import { Toolbar } from '../toolbar/toolbar';


@Component({
  selector: 'app-reserva',
  imports: [Mesas, Toolbar, ],
  templateUrl: './reserva.html',
  styleUrl: './reserva.css'
})
export class Reserva {

}
