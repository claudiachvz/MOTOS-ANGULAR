import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Header } from './header';

describe('Header', () => {
  it('muestra los 4 enlaces del menú con sus rutas', async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const enlaces = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('nav a'),
    ).map((a) => [a.textContent?.trim(), a.getAttribute('href')]);

    expect(enlaces).toEqual([
      ['Inicio', '/'],
      ['Nosotros', '/nosotros'],
      ['Productos', '/productos'],
      ['Contacto', '/contacto'],
    ]);
  });
});
