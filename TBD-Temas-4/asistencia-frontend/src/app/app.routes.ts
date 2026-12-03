
import { Routes } from '@angular/router';

import { Dashboard } from './pages/dashboard/dashboard';
import { Docentes } from './pages/docentes/docentes';
import { Materias } from './pages/materias/materias';
import { Horarios } from './pages/horarios/horarios';
import { Asistencias } from './pages/asistencias/asistencias';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: Dashboard
  },
  {
    path: 'docentes',
    component: Docentes
  },
  {
    path: 'materias',
    component: Materias
  },
  {
    path: 'horarios',
    component: Horarios
  },
  {
  path: 'asistencias',
  component: Asistencias
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
