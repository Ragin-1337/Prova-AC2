import { Routes } from '@angular/router';

import { TarefaCadastro } from './tarefa-cadastro/tarefa-cadastro';
import { TarefaListagem } from './tarefas-listagem/tarefas-listagem';

export const routes: Routes = [
  { path: 'cadastrarTarefa', component: TarefaCadastro},
  { path: 'listarTarefa', component: TarefaListagem},

];
