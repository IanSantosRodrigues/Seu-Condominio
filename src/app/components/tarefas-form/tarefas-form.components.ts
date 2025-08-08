import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges, output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Tarefa } from '../../services/tarefa.service';

@Component({
  selector: 'app-tarefas-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './tarefas-form.component.html',
  styleUrls: []
})
export class TarefasFormComponent implements OnChanges {
  @Input() tarefaParaEditar: Tarefa | null = null;
  @Output() save = new EventEmitter<Tarefa>();
  @Output() delete = new EventEmitter<void>();

  tarefaForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.tarefaForm = this.fb.group({
      id: [null],
      titulo: ['', Validators.required],
      dataInicio: ['', Validators.required],
      dataConclusao: ['', Validators.required],
      custoEstimado: [0, [Validators.required, Validators.min(0)]],
      status: ['Pendente', Validators.required]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.tarefaParaEditar) {
      this.tarefaForm.patchValue({
        ...this.tarefaParaEditar,
        dataInicio: this.formatDate(this.tarefaParaEditar.dataInicio),
        dataConclusao: this.formatDate(this.tarefaParaEditar.dataConclusao)
      });
    } else {
      this.tarefaForm.reset({ status: 'Pendente', custoEstimado: 0 });
    }
  }

  private formatDate(dateString: string): string {
    if (!dateString) return '';
    return dateString.split('T')[0];
  }

  onSubmit(): void {
    if (this.tarefaForm.invalid) {
      this.tarefaForm.markAllAsTouched();
      return;
    }

    const formValue = this.tarefaForm.value;

    const tarefaBase = {
      titulo: formValue.titulo,
      dataInicio: new Date(formValue.dataInicio).toISOString(),
      dataConclusao: new Date(formValue.dataConclusao).toISOString(),
      custoEstimado: formValue.custoEstimado,
      status: formValue.status,
    };

    const operacaoFinal = formValue.id
      ? { ...tarefaBase, id: formValue.id }
      : tarefaBase;

    this.save.emit(operacaoFinal as Tarefa);
  }

  onDelete(): void {
    this.delete.emit();
  }
}