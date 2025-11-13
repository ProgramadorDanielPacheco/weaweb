import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GestionProductos {
  productos: any[]=[]
  
  add(producto: any){
    this.productos.push(producto);
  }
  getAll(){
    return this.productos
  }
}
