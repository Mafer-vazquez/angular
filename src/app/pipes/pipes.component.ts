import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstadosPipe } from '../estados.pipe';

@Component({
  selector: 'app-pipes',
  standalone: true,
  imports: [CommonModule, EstadosPipe],
  templateUrl: './pipes.component.html',
  styleUrl: './pipes.component.css'
})
export class PipesComponent implements OnInit {
  name = 'Mafumafu';
  date = '2024-06-01T12:00:00Z';
  estado = 0;

  constructor() {}

  ngOnInit(): void {}
}