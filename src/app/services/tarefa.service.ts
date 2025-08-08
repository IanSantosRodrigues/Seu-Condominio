import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Tarefa {
  id?: number;
  titulo: string;
  dataInicio: string;
  dataConclusao: string;
  custoEstimado: number;
  status: string;
}

export interface Comentario {
  id?: number;
  tarefaId: number;
  nomeUsuario: string;
  urlFotoUsuario: string;
  data: string;
  texto: string;
}

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private apiUrl = 'http://localhost:3000'; 

  constructor(private http: HttpClient) { }

 
  getTarefas(): Observable<Tarefa[]> {
    
    return this.http.get<Tarefa[]>(`${this.apiUrl}/tarefas`);
  }

  createTarefa(tarefa: Tarefa): Observable<Tarefa> {
    return this.http.post<Tarefa>(`${this.apiUrl}/tarefas`, tarefa);
  }

  updateTarefa(tarefa: Tarefa): Observable<Tarefa> {
    return this.http.put<Tarefa>(`${this.apiUrl}/tarefas/${tarefa.id}`, tarefa);
  }

  deleteTarefa(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/tarefas/${id}`);
  }

  getComentariosPorTarefaId(tarefaId: number): Observable<Comentario[]> {
    return this.http.get<Comentario[]>(`${this.apiUrl}/comentarios?tarefaId=${tarefaId}`);
  }

  createComentario(comentario: Comentario): Observable<Comentario> {
    return this.http.post<Comentario>(`${this.apiUrl}/comentarios`, comentario);
  }
}