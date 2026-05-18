import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CategoriaService } from '../../services/categoria';

@Component({
  selector: 'app-categoria-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './categoria-form.html',
  styleUrls: ['./categoria-form.css']
})
export class CategoriaFormComponent implements OnInit {

  id: string = '';

  categoria = {
    nombre: '',
    descripcion: ''
  };

  constructor(
    private categoriaService: CategoriaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.id = params['id'];

        this.categoriaService.getCategoria(this.id)
          .subscribe(res => {
            this.categoria = res.data;
          });
      }
    });

  }

  guardar() {

    if (this.id) {
      this.categoriaService.actualizar(this.id, this.categoria)
        .subscribe(() => {
          alert('Categoría actualizada');
          this.router.navigate(['/categorias']);
        });
    } else {
      this.categoriaService.crear(this.categoria)
        .subscribe(() => {
          alert('Categoría creada');
          this.router.navigate(['/categorias']);
        });
    }

  }
}