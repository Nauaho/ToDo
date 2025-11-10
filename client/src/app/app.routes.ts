import { Routes } from '@angular/router';
import { TaskDetails } from './components/task-details.component';
import { HomePage } from './components/task-home.component';
export const routes: Routes = [
  {
    path: '',
    title: 'All ToDos',
    component: HomePage,
  },
  {
    path: ':taskId',
    title: 'ToDo',
    component: TaskDetails,
  },
];
