export abstract class ComponenteMenu {
  protected nombre: string;
  protected descripcion: string;

  constructor(nombre: string, descripcion: string = "") {
    this.nombre = nombre;
    this.descripcion = descripcion;
  }

  getNombre(): string {
    return this.nombre;
  }

  getDescripcion(): string {
    return this.descripcion;
  }

  add(componente: ComponenteMenu): void {
    throw new Error("Operación no soportada.");
  }

  remove(componente: ComponenteMenu): void {
    throw new Error("Operación no soportada.");
  }

  abstract getPrecio(): number;
}
