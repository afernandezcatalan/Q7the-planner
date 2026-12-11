import { Routes } from '@angular/router';
//Importamos nuestras paginas
import { Principal } from './paginas/principal/principal';
import { NuevaTarea } from './paginas/nueva-tarea/nueva-tarea';

export const routes: Routes = [
  {path: '', component: Principal, title: 'Planner 4 you'},
  {path: 'NuevaTarea', component: NuevaTarea, title: 'Planner 4 your | Nueva tarea'}
];
