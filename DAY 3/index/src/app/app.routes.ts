import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Districts } from './districts/districts';  

export const routes: Routes = [
    {path: "",component:Home},
    {path:"districts",component:Districts}
];
