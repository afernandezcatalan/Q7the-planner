import { Component,signal } from '@angular/core';

//importamos el componente calendario
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-principal',
  imports: [MatDatepickerModule, MatCardModule],
  templateUrl: './principal.html',
  styleUrl: './principal.css',
})
export class Principal {
  fechaSeleccionada = signal<Date | null>(new Date());
}
