import { Injectable } from '@angular/core';

export interface Tarefa {
  id: number;
  titulo: string;
  autor: string;
  vencimento: number;
  marcarConcluida?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private Tarefa: Tarefa[] = [];

  listar(): Tarefa[] {
    return this.Tarefa;
  }

  private nextId(): number {
    return Date.now();
  }

  adicionar(l: Tarefa): void {
    this.Tarefa.push(l);
  }

  remover(id: number): void {
    const i = this.Tarefa.findIndex(l => l.id === id);
    if (i >= 0) this.Tarefa.splice(i, 1);
  }
}