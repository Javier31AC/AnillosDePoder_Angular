import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-portadores',
  imports: [FormsModule],
  templateUrl: './portadores.component.html',
  styleUrl: './portadores.component.css'
})
export class PortadoresComponent implements OnInit {

  nombreAnillo: string = '';
  nombrePortador: string = '';
  raza = '';
  nivel = 0;

  ngOnInit(): void {
    this.nombreAnillo = localStorage.getItem('nombreAnillo') ?? ''
    this.nombrePortador = localStorage.getItem('nombrePortador') ?? ''
    this.raza = localStorage.getItem('raza') ?? ''
    this.nivel = Number(localStorage.getItem('nivel') ?? 0)
  }


  guardarDatos(){
    localStorage.setItem('nombreAnillo', this.nombreAnillo)
    localStorage.setItem('nombrePortador', this.nombrePortador)
    localStorage.setItem('raza', this.raza)
    localStorage.setItem('nivel', JSON.stringify(this.nivel))
    alert('Datos guardados en el almacenamiento local.')
  }
}
