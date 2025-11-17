import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { GestionProductos } from '../../services/gestion-productos';
import { Router } from 'express';

@Component({
  selector: 'app-registro-producto',
  imports: [FormsModule, RouterModule],
  templateUrl: './registro-producto.html',
  styleUrl: './registro-producto.scss',
})
export class RegistroProducto {
  producto = {
    codigo: '',
    nombre: '',
    stock: 0
  }

  constructor(private gp: GestionProductos, private route: ActivatedRoute, private router: Router){}

  ngOnInit(): void{
    const id = this.route.snapshot.paramMap.get{'id'};
    if(id !=null){
      const dato = this.gp.getAll()[Number(id)]
      this.producto={ ...dato}
    }
  }

  guardar(){
    this.gp.add(this.producto)
    console.log("Intentando guardar", this.producto);
    this.router.navigate
  }
}
