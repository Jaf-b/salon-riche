import { Routes } from '@angular/router';
import {APP_NAME} from '../constant-variable';
import {inject} from '@angular/core';
import {Authentication} from './core/services/authentication.service';
import {AuthGuard, canActivate, redirectLoggedInTo, redirectUnauthorizedTo} from '@angular/fire/auth-guard';
import Admin from './views/private/admin';

const redirectToLogin = () => redirectUnauthorizedTo(['login']);
const redirectToHome = () => redirectLoggedInTo(['admin']);
export const routes: Routes = [
  {
    title: `${APP_NAME} | Home`,
    path: 'home',
    ...canActivate(redirectToHome),
    loadComponent: () => import('./views/public/landing-page').then(m => m.default),
  },
  {
    title: `${APP_NAME} | Login`,
    path: 'login',
    ...canActivate(redirectToHome),
    loadComponent: () => import('./views/public/login').then(m => m.Login),

  },
  {
    path: 'admin',
    loadComponent:()=> import('./views/private/admin').then(m=>m.default),
    ...canActivate(redirectToLogin),
    children: [
      {
        title: `${APP_NAME} | Dashboard`,
        path: 'dashboard',
        loadComponent : () => import('./views/private/dashboard').then(m => m.Dashboard),
      },
      {
        title: `${APP_NAME} | Rendez-vous`,
        path: 'appointments',
        loadComponent : () => import('./views/private/appointment').then(m => m.Appointment),
      },
      {
        title: `${APP_NAME} | Caisse`,
        path: 'caisse',
        loadComponent : () => import('./views/private/caisse').then(m => m.Caisse),
      },
      {
        title: `${APP_NAME} | Employées`,
        path: 'employees',
        loadComponent : () => import('./views/private/employee').then(m => m.Employee),
      },
      {
        title: `${APP_NAME} | Produits`,
        path: 'products',
        loadComponent : () => import('./views/private/product').then(m => m.Product),
      },
      {
        title: `${APP_NAME} | Rapports`,
        path: 'reports',
        loadComponent : () => import('./views/private/report').then(m => m.Report),
      },
      {
        title: `${APP_NAME} | Prestations`,
        path: 'services',
        loadComponent : () => import('./views/private/services').then(m => m.Services),
      },
      {
        title: `${APP_NAME} | Paramètres`,
        path: 'settings',
        loadComponent : () => import('./views/private/setting').then(m => m.Setting),
      },
      {
        path:'',
        pathMatch:'full',
        redirectTo: ()=>  'dashboard'
      }, {
        path:'**',
        pathMatch:'full',
        redirectTo: ()=> 'dashboard'
      },
    ]
  },
  {
    path:'**',
    pathMatch:'full',
    redirectTo: ()=> 'home'
  },
  {
    path:'',
    pathMatch:'full',
    redirectTo: ()=>  'home'
  }
];
