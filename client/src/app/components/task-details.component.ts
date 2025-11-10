import { Component, inject, Input, OnInit } from '@angular/core';
import { TasksService } from '../services/tasks.service';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  template: `
    <div>
      <form [formGroup]="taskFormGroup">
        <div class="buttons">
          @if(!editMode){
          <button (click)="onDelete()">Delete</button>
          <button (click)="onEdit()">Edit</button>
          } @else {
          <button (click)="onCancel()">Cancel</button>
          <button (click)="onSave()">Save</button>
          }
        </div>
        <input
          type="checkbox"
          [checked]="this.task()?.isDone"
          (change)="onDone(task()!.id, !task()!.isDone)"
        />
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
  });

  editMode = false;

  ngOnInit(): void {
    this.tasksService.getById(this.taskId).add(() =>
      this.taskFormGroup.reset({
        title: this.task()?.title,
        description: this.task()?.description,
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
    });
    this.editMode = false;
  }

  onSave() {
    this.tasksService.update(this.taskId, {
      title: this.taskFormGroup.value.title ?? undefined,
      description: this.taskFormGroup.value.description ?? undefined,
      isDone: false,
    });
    this.editMode = false;
  }

  onDone(id: number, status: boolean) {
    this.tasksService.setIsDone(id, status);
  }
}
