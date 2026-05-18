import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductoService } from '../../services/producto';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './productos.html',
  styleUrls: ['./productos.css']
})
export class ProductosComponent implements OnInit {

  productos: any[] = [];

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.productoService.getProductos()
      .subscribe(res => {
        this.productos = res.data;
      });
  }

  eliminar(id: string) {
    if (confirm('¿Eliminar producto?')) {
      this.productoService.eliminar(id)
        .subscribe(() => this.listar());
    }
  }
}