import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TarefaService, Tarefa } from '../tarefa-service';


@Component({
  selector: 'app-Tarefas-listagem',
  imports: [CommonModule],
  templateUrl: './tarefas-listagem.html',
  styleUrl: './tarefas-listagem.css'
})
export class TarefaListagem {
   tarefa: Tarefa[] = [];

  constructor(private srv: TarefaService) {
    this.tarefa = this.srv.listar();
  }

  remover(id: number) {
    this.srv.remover(id);
  }

}