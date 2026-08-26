import { Routes } from '@angular/router';

import { RegisterPageComponent } from './features/auth/register/pages/register-page.component/register-page.component';
import { LoginPageComponent } from './features/auth/login/pages/login-page.component/login-page.component';
import { RoomsManagementPageComponent } from './features/rooms/management/pages/rooms-management-page.component/rooms-management-page.component';

export const routes: Routes = [
  {
    path: 'auth',
    children: [
      {
        path: 'registro',
        component: RegisterPageComponent,
      },
      {
        path: 'iniciar-sesion',
        component: LoginPageComponent,
      },
    ],
  },
  {
    path: 'dormitorios',
    children: [
      {
        path: 'gestion',
        component: RoomsManagementPageComponent,
      },
    ],
  },
];
