import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TasksService } from '../services/tasks.service';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'task-form',
  imports: [ReactiveFormsModule],
  styles: `
  .task-form-card {
  max-width: 500px;
  margin: 2rem auto;
  padding: 2rem;
  border-radius: 12px;
  background-color: #fff;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  font-family: Arial, sans-serif;
}

.task-form-card h2 {
  margin: 0 0 1rem 0;
  font-size: 1.5rem;
  text-align: center;
  color: #333;
  }

  .task-form-card label {
    font-weight: bold;
    margin-bottom: 0.3rem;
    color: #555;
  }

  .task-form-card input,
  .task-form-card textarea {
    width: 100%;
    padding: 0.6rem 0.8rem;
    border: 1px solid #ccc;
    border-radius: 8px;
    font-size: 1rem;
    transition: border-color 0.2s, box-shadow 0.2s;
    box-sizing: border-box;
  }

  .task-form-card input:focus,
  .task-form-card textarea:focus {
    outline: none;
    border-color: #4a90e2;
    box-shadow: 0 0 0 2px rgba(74,144,226,0.2);
  }

  .task-form-card textarea {
    resize: vertical;
  }

  .task-form-card button {
    padding: 0.7rem 1rem;
    background-color: #4a90e2;
    color: #fff;
    border: none;
    border-radius: 8px;
    font-weight: bold;
    font-size: 1rem;
    cursor: pointer;
    transition: background-color 0.2s, transform 0.1s;
  }

  .task-form-card button:hover:not(:disabled) {
    background-color: #357ab7;
    transform: translateY(-1px);
  }

  .task-form-card button:disabled {
    background-color: #aaa;
    cursor: not-allowed;
  }
    `,
  template: `
    <form [formGroup]="taskForm" (ngSubmit)="handleSubmit()" class="task-form-card">
      <input formControlName="title" type="text" placeholder="Task title" />
      <textarea
        formControlName="description"
        placeholder="Description (4000 character max)"
        rows="4"
      ></textarea>
      <button type="submit" [disabled]="!taskForm.valid">Add</button>
    </form>
  `,
})
export class TaskForm {
  taskService = inject(TasksService);

  taskForm = new FormGroup({
    title: new FormControl('', Validators.required),
    description: new FormControl('', Validators.maxLength(4000)),
  });

  handleSubmit() {
    this.taskService
      .create({
        title: this.taskForm.value.title ?? undefined,
        description: this.taskForm.value.description ?? undefined,
        isDone: false,
      })
      .add(() => this.taskForm.reset());
  }
}
