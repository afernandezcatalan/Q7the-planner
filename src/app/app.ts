import { Component, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';

//importamos nuestros componentes
import { Cabecera } from './componentes/cabecera/cabecera';
import { Menu } from './componentes/menu/menu';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Cabecera, Menu],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('The planner 4you');
}
