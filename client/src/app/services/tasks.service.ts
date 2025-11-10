// src/app/people/services/people.service.ts
import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task } from '../models/task.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private apiUrl = `${environment.apiUrl}/tasks`;

  private _tasksSignal = signal<Task[]>([]);
  tasks = this._tasksSignal.asReadonly();

  private loadingSignal = signal(false);
  loading = this.loadingSignal.asReadonly();

  private _currentTaskSignal = signal<Task | null>(null);
  currentTask = this._currentTaskSignal.asReadonly();

  private _http = inject(HttpClient);

  loadAll() {
    console.log(this.apiUrl);
    this.loadingSignal.set(true);
    this._http.get<Task[]>(this.apiUrl).subscribe({
      next: (tasks) => {
        this._tasksSignal.set(tasks);
        this.loadingSignal.set(false);
      },
      error: (err) => {
        console.error('Error loading todos:', err);
        this.loadingSignal.set(false);
      },
    });
  }

  getById(id: number) {
    this.loadingSignal.set(true);
    return this._http.get<Task>(`${this.apiUrl}/${id}`).subscribe({
      next: (task) => {
        this._currentTaskSignal.set(task);
        this.loadingSignal.set(false);
      },
      error: (err) => {
        console.error(`Error loading task ${id}`, err);
        this.loadingSignal.set(false);
      },
    });
  }

  create(task: Partial<Task>) {
    this.loadingSignal.set(true);
    return this._http.post<Task>(this.apiUrl, task).subscribe({
      next: (task) => {
        this._currentTaskSignal.set(task);
        this._tasksSignal.update((tasks) => tasks.concat(task));
        this.loadingSignal.set(false);
      },
      error: (err) => {
        console.error('Error creating task:', err);
        this.loadingSignal.set(false);
      },
    });
  }

  update(id: number, patch: Partial<Task>) {
    this.loadingSignal.set(true);
    return this._http.put<Task>(`${this.apiUrl}/${id}`, patch).subscribe({
      next: (task) => {
        this._currentTaskSignal.set(task);
        this._tasksSignal.update((tasks) =>
          tasks.map((t) => (t.id === task.id ? { ...t, ...patch } : t))
        );
        this.loadingSignal.set(false);
      },
      error: (err) => {
        console.error(`Error updating task ${id}`, err);
        this.loadingSignal.set(false);
      },
    });
  }

  delete(id: number) {
    console.log(id);
    this.loadingSignal.set(true);
    return this._http.delete<void>(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        this._currentTaskSignal.set(null);
        this._tasksSignal.update((tasks) => tasks.filter((task) => task.id !== id));
        this.loadingSignal.set(false);
      },
      error: (err) => {
        console.error(`Error deleting task ${id}`, err);
        this.loadingSignal.set(false);
      },
    });
  }

  setIsDone(id: number, status: boolean) {
    return this.update(id, { isDone: status });
  }
}
