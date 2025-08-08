import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tarefa, TarefaService } from '../../services/tarefa.service';
import { TarefasFormComponent } from '../tarefas-form/tarefas-form.components';
import { ComentariosComponent } from '../comentarios/comentarios.component';


declare var bootstrap: any;

@Component({
  selector: 'app-tarefas-lista',
  standalone: true,
  imports: [
    CommonModule,
    TarefasFormComponent,
    ComentariosComponent
  ],
  templateUrl: './tarefas-lista.component.html',
  styleUrls: ['./tarefas-lista.component.scss']
})
export class TarefasListaComponent implements OnInit {
  tarefas: Tarefa[] = [];
  selectedTarefa: Tarefa | null = null;
  taskModal: any;

  constructor(private tarefaService: TarefaService) { }

  ngOnInit(): void {
    this.loadTarefas();
    const modalElement = document.getElementById('taskFormModal');
    if (modalElement) this.taskModal = new bootstrap.Modal(modalElement);
  }

  loadTarefas(): void {
    this.tarefaService.getTarefas().subscribe(data => this.tarefas = data);
  }

  openTaskModal(tarefa?: Tarefa): void {
    this.selectedTarefa = tarefa ? { ...tarefa } : null;
    this.taskModal.show();
  }

  deleteTarefa(id: number | undefined): void {

    if (!id) {
      console.error('ID inválido para exclusão!');
      return;
    }

    if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
      this.tarefaService.deleteTarefa(id).subscribe(() => {
        console.log('Tarefa excluída com sucesso!');
        this.loadTarefas();
      });
    }
  }

  handleDelete(): void {

    if (this.selectedTarefa && this.selectedTarefa.id) {
      this.deleteTarefa(this.selectedTarefa.id);

      this.taskModal.hide();
    }
  }

  handleSave(tarefa: Tarefa): void {
    if (tarefa.id) {

      this.tarefaService.updateTarefa(tarefa).subscribe(tarefaAtualizada => {



        const index = this.tarefas.findIndex(t => t.id === tarefaAtualizada.id);


        if (index !== -1) {
          this.tarefas[index] = tarefaAtualizada;
        }

        this.taskModal.hide();
      });
    } else {

      this.tarefaService.createTarefa(tarefa).subscribe(novaTarefaComId => {

        console.log('Tarefa criada com sucesso no servidor:', novaTarefaComId);

        this.tarefas.push(novaTarefaComId);

        this.taskModal.hide();
      });
    }
  }
}