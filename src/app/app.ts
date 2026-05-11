import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MascotasComponent } from './components/mascotas/mascotas'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MascotasComponent], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'practica-11-ezla';
}
