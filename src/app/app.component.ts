import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PipesComponent } from './pipes/pipes.component';
import { FormulariosComponent } from './formularios/formularios.component';
import { TodosComponent } from './todos/todos.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    PipesComponent,
    FormulariosComponent,
    TodosComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'miprimerproyecto';
}
