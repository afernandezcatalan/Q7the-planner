import { Component } from '@angular/core';
import { Perfil } from '../perfil/perfil';


@Component({
  selector: 'app-cabecera',
  imports: [Perfil],
  templateUrl: './cabecera.html',
  styleUrl: './cabecera.css',
})
export class Cabecera {}
