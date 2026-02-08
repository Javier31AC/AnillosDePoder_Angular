import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PersonajesService } from '../../servicios/personajes-service.component'
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';


@Component({
  selector: 'app-buscar-personaje',
  imports: [ButtonModule],
  templateUrl: './buscar-personaje.component.html',
  styleUrl: './buscar-personaje.component.css',
})
export class BuscarPersonajeComponent implements OnInit {

  personajes: any [] = [];
  error = ''

  constructor(private personajeService: PersonajesService,private cdr: ChangeDetectorRef, private route: Router
  ){

  }

  editar(id:number){

    this.route.navigate(["/editar",id])
  }

  crearPersonaje(){
     this.route.navigate(["/crearPersonaje"])
  }

  ngOnInit(): void {
    this.cargarPersonajes();


  }

  cargarPersonajes () {
    this.personajeService.obtenerPersonajes().subscribe({
      next: data => {
        console.log(data)
        this.personajes = data
        this.cdr.detectChanges()
      }, error: err => {
        this.error = 'Se ha producido un error'
      }
    })
  }
}
