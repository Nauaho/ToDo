import { Component } from '@angular/core';
import { TaskForm } from './task-form.component';
import { TaskList } from './tasks-list.component';

@Component({
  standalone: true,
  template: `
    <task-form />
    <task-list />
  `,
  imports: [TaskForm, TaskList],
})
export class HomePage {}
