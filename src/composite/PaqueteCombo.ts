import { ComponenteMenu } from './ComponenteMenu.ts';

export class PaqueteCombo extends ComponenteMenu {
  private componentes: ComponenteMenu[] = [];
  private precioFijo: number | null;

  constructor(nombre: string, precioFijo: number | null = null, descripcion: string = "") {
    super(nombre, descripcion);
    this.precioFijo = precioFijo;
  }

  add(componente: ComponenteMenu): void {
    this.componentes.push(componente);
  }

  remove(componente: ComponenteMenu): void {
    const index = this.componentes.indexOf(componente);
    if (index !== -1) {
      this.componentes.splice(index, 1);
    }
  }

  getPrecio(): number {
    if (this.precioFijo !== null) {
      return this.precioFijo;
    }
    return this.componentes.reduce((total, comp) => total + comp.getPrecio(), 0);
  }
}
