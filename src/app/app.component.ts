import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EstructuralComponent } from './estructural/estructural.component';
import { AtributoComponent } from './atributo/atributo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, EstructuralComponent, AtributoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'miprimerproyecto';
}
