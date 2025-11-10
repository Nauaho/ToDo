import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TasksService } from '../services/tasks.service';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'task-form',
  imports: [ReactiveFormsModule],
  styles: `

    `,
  template: `
    <form [formGroup]="taskForm" (ngSubmit)="handleSubmit()">
      <input formControlName="title" type="text" />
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
