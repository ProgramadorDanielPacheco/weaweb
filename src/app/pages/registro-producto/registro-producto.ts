import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registro-producto',
  imports: [FormsModule],
  templateUrl: './registro-producto.html',
  styleUrl: './registro-producto.scss',
})
export class RegistroProducto {
  producto = {
    codigo: '',
    nombre: '',
    stock: 0
  }

  guardar(){
    console.log("Intentando guardar", this.producto);
  }
}
