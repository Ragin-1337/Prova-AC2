import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarefaListagem } from './tarefas-listagem';

describe('TarefasListagem', () => {
  let component: TarefaListagem;
  let fixture: ComponentFixture<TarefaListagem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarefaListagem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TarefaListagem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
