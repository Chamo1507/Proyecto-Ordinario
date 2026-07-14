import { ComponenteMenu } from './ComponenteMenu.ts';

export class ProductoIndividual extends ComponenteMenu {
  private precio: number;

  constructor(nombre: string, precio: number, descripcion: string = "") {
    super(nombre, descripcion);
    this.precio = precio;
  }

  getPrecio(): number {
    return this.precio;
  }
}
