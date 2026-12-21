import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Productos } from './products';
import { Product, Products } from '../../services/products';

describe('Productos (página)', () => {
  let fixture: ComponentFixture<Productos>;
  let el: HTMLElement;

  const catalogoFalso: Product[] = [
    { id: 1, nombre: 'Moto A', descripcion: 'Desc A', precio: 1000, imagen: '/Imagen/a.jpg' },
    { id: 2, nombre: 'Moto B', descripcion: 'Desc B', precio: 2500, imagen: '/Imagen/b.jpg' },
  ];

  async function montar(productos: Product[]) {
    await TestBed.configureTestingModule({
      imports: [Productos],
      providers: [{ provide: Products, useValue: { getProducts: () => productos } }],
    }).compileComponents();

    fixture = TestBed.createComponent(Productos);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  }

  it('pinta una tarjeta por cada producto del servicio', async () => {
    await montar(catalogoFalso);

    expect(el.querySelectorAll('article.producto').length).toBe(2);
  });

  it('cada tarjeta muestra nombre, descripción, precio e imagen con alt', async () => {
    await montar(catalogoFalso);

    const tarjeta = el.querySelectorAll('article.producto')[1];
    const img = tarjeta.querySelector('img')!;

    expect(tarjeta.querySelector('h3')?.textContent).toBe('Moto B');
    expect(tarjeta.querySelector('p')?.textContent).toBe('Desc B');
    expect(tarjeta.querySelector('strong')?.textContent).toBe('2500');
    expect(img.getAttribute('src')).toBe('/Imagen/b.jpg');
    expect(img.getAttribute('alt')).toBe('Moto B');
  });

  it('no pinta tarjetas si el catálogo está vacío', async () => {
    await montar([]);

    expect(el.querySelectorAll('article.producto').length).toBe(0);
    expect(el.querySelector('h1')?.textContent).toBe('Nuestros productos');
  });
});
