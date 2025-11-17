import { Component, OnInit } from '@angular/core';
import { GestionProductos } from '../services/gestion-productos';
import { RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listado',
  imports: [RouterModule, CommonModule],
  templateUrl: './listado.html',
  styleUrl: './listado.scss',
})
export class Listado implements OnInit {
  
  productos: any[] = []

  constructor(private gp: GestionProductos, 
    private router: Router){
    
  }

  ngOnInit(): void {
    this.productos = this.gp.getAll
  }



}
