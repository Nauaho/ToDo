import { Component, computed, inject, OnInit } from '@angular/core';
import { TasksService } from '../services/tasks.service';
import { Task } from '../models/task.model';
import { RouterLink } from '@angular/router';
import { TaskForm } from './task-form.component';

@Component({
  selector: 'task-list',
  standalone: true,
  styles: `
  .todo-list {
    width: 600px;
    margin: 2rem auto;
    padding: 0;           
    list-style: none;     
    font-family: Arial, sans-serif;
  }

  .todo-list li {
    background-color: #f7f7f7;
    padding: 1rem;
    margin-bottom: 1rem;
    border-radius: 8px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
    display: flex;
    flex-direction: column;
  }

  .todo-title {
    font-weight: bold;
    margin-bottom: 0.5rem;
    font-size: 1.1rem;
  }

  .todo-description {
    color: #555;
    line-height: 1.4;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  `,
  template: `
    @defer (on immediate){ @if(tasks().length === 0) {
    <p>No tasks found</p>
    } @else{
    <ul class="todo-list">
      @for(task of tasks(); track task.id){
      <li>
        <div class="todo-item">
          <div routerLink="{{ task.id }}">
            <p>
              <b>{{ task.title }}</b>
            </p>
            <p class="todo-description">{{ task.description }}</p>
          </div>
          <input type="checkbox" [checked]="task.isDone" (change)="onDone(task.id, !task.isDone)" />
        </div>
      </li>
      }
    </ul>
    } } @loading{
    <p>Loading tasks...</p>
    }
  `,
  imports: [RouterLink],
})
export class TaskList implements OnInit {
  tasksService = inject(TasksService);

  tasks = this.tasksService.tasks;

  ngOnInit(): void {
    this.tasksService.loadAll();
  }

  onDone(id: number, status: boolean) {
    this.tasksService.setIsDone(id, status);
  }
}
