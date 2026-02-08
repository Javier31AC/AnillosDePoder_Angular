import { Component, OnInit } from '@angular/core';
import { PersonajesService } from '../../servicios/personajes-service.component';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detalle-personaje',
  imports: [],
  templateUrl: './detalle-personaje.component.html',
  styleUrl: './detalle-personaje.component.css',
})
export class DetallePersonajeComponent implements OnInit {

  constructor(private personaService: PersonajesService, private routeActive: ActivatedRoute){
    const id = this.routeActive.snapshot.paramMap.get("id");
    alert("Tengo la id: " + id);
  }
 

  ngOnInit(): void {
    
  }
}
