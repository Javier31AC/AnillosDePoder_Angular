import { Component } from '@angular/core';
import { ConfirmarPopupComponent } from '../confirmar-popup/confirmar-popup.component';
import { BuscarPersonajeComponent } from '../../personajes/buscar-personaje/buscar-personaje.component';
import { ConfiguracionPopup } from '../../interfaces/configuracion-popup';
import { ButtonSeverity } from "primeng/button";

@Component({
  selector: 'app-padre',
  imports: [ConfirmarPopupComponent],
  templateUrl: './padre.component.html',
  styleUrl: './padre.component.css',
})
export class Padre {

  parametrosModal: ConfiguracionPopup = {
    message : "Buenas este es mi primer popup",
    header : "Personaje",
    nameButton: "Borrar",
    severity: "danger"
  }

}
