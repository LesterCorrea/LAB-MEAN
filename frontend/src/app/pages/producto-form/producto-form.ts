import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductoService } from '../../services/producto';
import { CategoriaService } from '../../services/categoria';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './producto-form.html',
  styleUrls: ['./producto-form.css']
})
export class ProductoFormComponent implements OnInit {

  id: string = '';
  categorias: any[] = [];

  producto = {
    nombre: '',
    precio: 0,
    stock: 0,
    categoria: ''
  };

  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.categoriaService.getCategorias()
      .subscribe(res => {
        this.categorias = res.data;
      });

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.id = params['id'];

        this.productoService.getProducto(this.id)
          .subscribe(res => {
            this.producto = {
              ...res.data,
              categoria: res.data.categoria?._id
            };
          });
      }
    });

  }

  guardar() {

    if (this.id) {
      this.productoService.actualizar(this.id, this.producto)
        .subscribe(() => {
          alert('Producto actualizado');
          this.router.navigate(['/']);
        });
    } else {
      this.productoService.crear(this.producto)
        .subscribe(() => {
          alert('Producto creado');
          this.router.navigate(['/']);
        });
    }

  }
}