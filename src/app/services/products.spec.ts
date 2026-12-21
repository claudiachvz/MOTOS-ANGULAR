import { TestBed } from '@angular/core/testing';

import { Products } from './products';

describe('Products (servicio)', () => {
  let service: Products;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Products);
  });

  it('devuelve las 4 motos del catálogo', () => {
    expect(service.getProducts().length).toBe(4);
  });

  it('cada moto tiene id único, precio positivo e imagen de la carpeta /Imagen', () => {
    const productos = service.getProducts();
    const ids = productos.map((p) => p.id);

    expect(new Set(ids).size).toBe(productos.length);
    for (const p of productos) {
      expect(p.precio).toBeGreaterThan(0);
      expect(p.nombre.trim()).not.toBe('');
      expect(p.imagen).toMatch(/^\/Imagen\/.+\.jpg$/);
    }
  });

  it('escribe bien la marca Kawasaki', () => {
    const nombres = service.getProducts().map((p) => p.nombre);

    expect(nombres).toContain('Kawasaki 600');
    expect(nombres.some((n) => n.includes('Kawasaky'))).toBe(false);
  });
});
