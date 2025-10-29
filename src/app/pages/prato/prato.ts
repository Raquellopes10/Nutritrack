import { Component } from '@angular/core';
import { Toolbar } from '../toolbar/toolbar';
import { RouterModule } from '@angular/router';
import { Contador } from '../contador/contador';


@Component({
  selector: 'app-prato',
  standalone:true,
  imports: [Toolbar, Contador, RouterModule],
  templateUrl: './prato.html', 
  styleUrl: './prato.css'
})
export class Prato {

}
