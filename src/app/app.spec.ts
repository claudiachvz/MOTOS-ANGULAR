import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('pinta cabecera, contenido y pie de página', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('app-header nav')).not.toBeNull();
    expect(el.querySelector('main router-outlet')).not.toBeNull();
    expect(el.querySelector('app-footer')?.textContent).toContain('Todos los derechos reservado');
  });

  it('la ruta /productos muestra el catálogo con las 4 motos', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/productos');

    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe('Nuestros productos');
    expect(harness.routeNativeElement?.querySelectorAll('article.producto').length).toBe(4);
  });

  it('una ruta que no existe redirige al inicio', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/no-existe');

    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain(
      'Tenemos las mejores marcas',
    );
  });
});
