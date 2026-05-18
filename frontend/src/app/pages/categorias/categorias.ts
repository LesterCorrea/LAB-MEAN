import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CategoriaService } from '../../services/categoria';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './categorias.html',
  styleUrls: ['./categorias.css']
})
export class CategoriasComponent implements OnInit {

  categorias: any[] = [];

  constructor(private categoriaService: CategoriaService) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.categoriaService.getCategorias()
      .subscribe(res => {
        this.categorias = res.data;
      });
  }

  eliminar(id: string) {
    if (confirm('¿Eliminar categoría?')) {
      this.categoriaService.eliminar(id)
        .subscribe(() => this.listar());
    }
  }
}