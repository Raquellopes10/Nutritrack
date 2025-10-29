import { Component, ViewChild, ElementRef } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-cardapio-item',
  standalone:true,
  imports: [MatButtonModule, MatCardModule, RouterModule, FormsModule, CommonModule],
  templateUrl: './cardapio-item.html',
  styleUrls: ['./cardapio-item.css']
})
export class CardapioItem {

}

