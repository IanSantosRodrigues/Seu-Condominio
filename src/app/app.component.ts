import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TarefasListaComponent } from './components/tarefas-lista/tarefas-lista.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    TarefasListaComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'seu-condominio';
}