import { Component, inject, Input, OnInit } from '@angular/core';
import { TasksService } from '../services/tasks.service';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  template: `
    <div class="task-details-card">
      <form [formGroup]="taskFormGroup">
        <div class="buttons">
          @if(!editMode){
          <button (click)="onDelete()" class="btn btn-delete">Delete</button>
          <button (click)="onEdit()" class="btn btn-edit">Edit</button>
          } @else {
          <button (click)="onCancel()" class="btn btn-cancel">Cancel</button>
          <button (click)="onSave()" class="btn btn-save">Save</button>
          }
        </div>
        <div class="checkbox-container">
          <input
            type="checkbox"
            formControlName="isDone"
            (change)="onDone(task()!.id, !task()!.isDone)"
          />
          <label>Done</label>
        </div>
        <fieldset [disabled]="!editMode">
          <h1><input formControlName="title" type="text" /></h1>
          <textarea
            formControlName="description"
            placeholder="Description (4000 character max)"
            rows="4"
          ></textarea>
        </fieldset>
      </form>
    </div>
  `,
  styles: `
  .task-details-card {
    width: 900px;
    margin: 2rem auto;
    padding: 2rem;
    border-radius: 12px;
    background-color: #fff;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    font-family: Arial, sans-serif;
  }

.buttons {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  }

  .buttons .btn {
    padding: 0.5rem 1rem;
    border-radius: 8px;
    border: none;
    font-weight: bold;
    cursor: pointer;
    transition: background-color 0.2s, transform 0.1s;
  }

  .buttons .btn-edit,
  .buttons .btn-save {
    background-color: #4a90e2;
    color: #fff;
  }

  .buttons .btn-edit:hover,
  .buttons .btn-save:hover {
    background-color: #357ab7;
    transform: translateY(-1px);
  }

  .buttons .btn-delete,
  .buttons .btn-cancel {
    background-color: #e74c3c;
    color: #fff;
  }

  .buttons .btn-delete:hover,
  .buttons .btn-cancel:hover {
    background-color: #c0392b;
    transform: translateY(-1px);
  }

  .checkbox-container {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  fieldset {
    border: none;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  fieldset:disabled input,
  fieldset:disabled textarea {
    background-color: #f5f5f5;
    cursor: not-allowed;
  }

  input[type="text"],
  textarea {
    width: 100%;
    padding: 0.6rem 0.8rem;
    border: 1px solid #ccc;
    border-radius: 8px;
    font-size: 1rem;
    transition: border-color 0.2s, box-shadow 0.2s;
    box-sizing: border-box;
  }

  input[type="text"]:focus,
  textarea:focus {
    outline: none;
    border-color: #4a90e2;
    box-shadow: 0 0 0 2px rgba(74,144,226,0.2);
  }

  textarea {
    resize: vertical;
    min-height: 300px;
  }

  label {
    font-weight: bold;
    color: #555;
  }

  `,
  imports: [ReactiveFormsModule],
})
export class TaskDetails {
  @Input() taskId!: number;

  tasksService = inject(TasksService);
  task = this.tasksService.currentTask;
  router = inject(Router);
  taskFormGroup = new FormGroup({
    title: new FormControl(this.task()?.title, Validators.required),
    description: new FormControl(this.task()?.description, Validators.maxLength(4000)),
    isDone: new FormControl(this.task()?.isDone),
  });

  editMode = false;

  ngOnInit(): void {
    this.tasksService.getById(this.taskId).add(() =>
      this.taskFormGroup.reset({
        title: this.task()?.title,
        description: this.task()?.description,
        isDone: this.task()?.isDone,
      })
    );
  }

  onDelete() {
    this.tasksService.delete(this.taskId).add(() => this.router.navigate(['/']));
  }

  onEdit() {
    this.editMode = true;
  }

  onCancel() {
    this.taskFormGroup.reset({
      title: this.task()?.title,
      description: this.task()?.description,
      isDone: this.task()?.isDone,
    });
    this.editMode = false;
  }

  onSave() {
    this.tasksService.update(this.taskId, {
      title: this.taskFormGroup.value.title ?? undefined,
      description: this.taskFormGroup.value.description ?? undefined,
      isDone: this.taskFormGroup.value.isDone ?? undefined,
    });
    this.editMode = false;
  }

  onDone(id: number, status: boolean) {
    this.tasksService.setIsDone(id, status);
  }
}
