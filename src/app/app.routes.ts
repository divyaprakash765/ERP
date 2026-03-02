import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Signup } from './components/users/signup/signup';
import { Login } from './components/users/login/login';
import { Profile } from './components/profile/profile';
import { authGuard } from './guards/auth-guard';
import { noAuthGuard } from './guards/no-auth-guard';

export const routes: Routes = [
    {
        path : '',
        component: Home
    },
    {
        path : 'signup',
        component: Signup,
        canActivate: [noAuthGuard]
    },
    {
        path: 'login',
        component: Login,
        canActivate: [noAuthGuard]
    },
    {
        path: 'profile',
        component: Profile,
        canActivate: [authGuard]
    }
];
