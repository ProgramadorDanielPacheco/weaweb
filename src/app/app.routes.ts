import { Routes } from '@angular/router';
import { RegistroProducto } from './pages/registro-producto/registro-producto';
import { App } from './app';

export const routes: Routes = [
    {path: '', redirectTo: 'Inicio', pathMatch: 'full'},
    {path: 'Inicio', component: App},
    {path: 'producto/registrar', component: RegistroProducto}
];
