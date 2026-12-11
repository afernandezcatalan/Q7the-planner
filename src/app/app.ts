import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

//importamos el componente calendario
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatCardModule } from '@angular/material/card';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatDatepickerModule, MatCardModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('The planner 4you');

  fechaSeleccionada = signal<Date | null>(new Date());

}
