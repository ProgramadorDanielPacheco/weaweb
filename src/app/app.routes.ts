import { Routes } from '@angular/router';
import { RegistroProducto } from './pages/registro-producto/registro-producto';
import { App } from './app';
import { Listado } from './listado/listado';

export const routes: Routes = [
    {path: '', redirectTo: 'Inicio', pathMatch: 'full'},
    {path: 'Inicio', component: App},
    {path: 'producto/registrar', component: RegistroProducto},
    {path: 'producto/listado'},
    {path: 'producto/id'}
];
