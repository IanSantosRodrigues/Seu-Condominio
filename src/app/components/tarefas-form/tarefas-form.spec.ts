import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarefasForm } from './tarefas-form';

describe('TarefasForm', () => {
  let component: TarefasForm;
  let fixture: ComponentFixture<TarefasForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarefasForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TarefasForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
