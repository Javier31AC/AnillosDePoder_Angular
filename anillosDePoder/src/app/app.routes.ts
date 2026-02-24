import { Routes } from '@angular/router';
import { DetalleComponent } from './anillo/detalle/detalle.component';
import { BusquedaComponent } from './anillo/busqueda/busqueda.component';
import { DetalleRazaComponent } from './raza/detalle-raza/detalle-raza.component';
import { BuscarPersonajeComponent } from './personajes/buscar-personaje/buscar-personaje.component';
import { DetallePersonajeComponent } from './personajes/detalle-personaje/detalle-personaje.component';
import { PortadoresComponent } from './portadores/portadores.component';

export const routes: Routes = [
    { path: 'detalle', component: DetalleComponent },
    { path: 'buscar', component: BusquedaComponent },
    { path: 'detalleRaza', component: DetalleRazaComponent},
    { path: 'personajes', component: BuscarPersonajeComponent },
    { path: 'editar/:id', component: DetallePersonajeComponent },
    { path: 'crearPersonaje', component: DetallePersonajeComponent },
    {path: 'portadores', component: PortadoresComponent}
];
