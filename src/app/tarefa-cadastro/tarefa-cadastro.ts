import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TarefaService } from '../tarefa-service';

@Component({
  selector: 'app-tarefa-cadastro',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './tarefa-cadastro.html',
  styleUrls: ['./tarefa-cadastro.css']
})
export class TarefaCadastro {
  titulo = '';
  autor  = '';
  vencimento: number | null = null;
  marcarConcluida = '';

  constructor(private srv: TarefaService) {}

  salvar() {
    if (!this.titulo.trim() || !this.autor.trim() || !this.vencimento) return;
    this.srv.adicionar({
      id: 0,
      titulo: this.titulo.trim(),
      autor : this.autor.trim(),
      vencimento   : this.vencimento,
      marcarConcluida: this.marcarConcluida.trim() || undefined
    });
    this.titulo = ''; this.autor = ''; this.vencimento = null; this.marcarConcluida = '';
  }
}
