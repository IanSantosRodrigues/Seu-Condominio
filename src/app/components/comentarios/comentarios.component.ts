import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Comentario, TarefaService } from '../../services/tarefa.service';

@Component({
  selector: 'app-comentarios',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './comentarios.component.html',
  styleUrls: ['./comentarios.component.scss']
})
export class ComentariosComponent implements OnInit {
  @Input() tarefaId!: number;

  comentarios: Comentario[] = [];
  comentarioForm: FormGroup;

  constructor(
    private tarefaService: TarefaService,
    private fb: FormBuilder
  ) {
    this.comentarioForm = this.fb.group({
      texto: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    if (this.tarefaId) {
      this.tarefaService.getComentariosPorTarefaId(this.tarefaId).subscribe(data => {
        this.comentarios = data;
      });
    }
  }

  onSubmit(): void {
    if (this.comentarioForm.invalid) return;

    const novoComentario: Comentario = {
      tarefaId: this.tarefaId,
      texto: this.comentarioForm.value.texto,
      nomeUsuario: 'FulanoDeTal',
      urlFotoUsuario: 'https://i.pravatar.cc/40?u=FulanoDeTal',
      data: new Date().toISOString()
    };

    this.tarefaService.createComentario(novoComentario).subscribe(comentarioSalvo => {
      this.comentarios.unshift(comentarioSalvo);
    });
  }
}