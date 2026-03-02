import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Signup } from './components/users/signup/signup';
import { Login } from './components/users/login/login';
import { Profile } from './components/profile/profile';

export const routes: Routes = [
    {
        path : '',
        component: Home
    },
    {
        path : 'signup',
        component: Signup
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'profile',
        component: Profile
    }
];
