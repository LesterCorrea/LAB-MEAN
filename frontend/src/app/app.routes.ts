import { Routes } from '@angular/router';

import { ProductosComponent } from './pages/productos/productos';
import { CategoriasComponent } from './pages/categorias/categorias';
import { ProductoFormComponent } from './pages/producto-form/producto-form';
import { CategoriaFormComponent } from './pages/categoria-form/categoria-form';

export const routes: Routes = [
  { path: '', component: ProductosComponent },

  { path: 'categorias', component: CategoriasComponent },

  { path: 'producto/crear', component: ProductoFormComponent },
  { path: 'producto/editar/:id', component: ProductoFormComponent },

  { path: 'categoria/crear', component: CategoriaFormComponent },
  { path: 'categoria/editar/:id', component: CategoriaFormComponent },

  { path: '**', redirectTo: '' }
];