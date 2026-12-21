import { Injectable } from '@angular/core';

export interface Product{
  id: number;
  nombre:string;
  descripcion: string;
  precio: number;
  imagen: string;
}

@Injectable({
  providedIn: 'root'
})

export class Products {
  
  private products:Product[] = [
    {
      id: 1,
      nombre: 'Honda Transa LP',
      descripcion : 'Ideal para ciudad',
      precio: 6500,
      imagen: '/Imagen/cristinapechirra-suberbyke-1832226_1280.jpg'
    },
    {
      id: 2,
      nombre: 'Kawasaki 600',
      descripcion: 'Potente y elegante',
      precio: 9200,
      imagen: '/Imagen/kevinleung78-vietnam-6789287_1280.jpg'
    },
    {
      id: 3,
      nombre: 'Kawasaki KX 250',
      descripcion: 'Moderna y económica',
      precio: 3900,
      imagen: '/Imagen/nanduvasudevan-motorcycle-6580243_1280.jpg'
    },
   {
      id: 4,
      nombre: 'Suzuki 1200',
      descripcion: 'Moderna y económica',
      precio: 13900,
      imagen: '/Imagen/nguyenhuunam47-motorbikes-6695770_1280.jpg'
   }
  ]
  constructor(){}
  getProducts():Product[]{
    return this.products;
  }
}
