import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { timeInterval } from 'rxjs';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ButtonModule,RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  protected readonly title = signal('anillosDePoder');

  constructor() {}

  paises : any [] = []
  error = ''

  ngOnInit(): void {}

}
