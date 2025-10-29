import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Cardapio } from './pages/cardapio/cardapio';
import { Prato } from './pages/prato/prato';
import { Sacola } from './pages/sacola/sacola';
import { Reserva } from './pages/reserva/reserva';
import { Forms } from './pages/forms/forms';

import { Conta } from './pages/conta/conta';




export const routes: Routes = [
    {path: '', component:Cardapio}, //primeira rota 
    {path: 'login', component: Login},//rota para login 
    {path: 'prato', component : Prato}, // rota para o prato
    {path: 'sacola', component : Sacola}, //rota para a sacola
    {path: 'reserva', component : Reserva},//rota para reserva  
    {path: 'forms', component : Forms}, // rota para o formulario 
    {path: 'conta', component : Conta}, // rota para a conta 

   


];
