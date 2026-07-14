import { ComponenteMenu } from '../composite/ComponenteMenu.ts';

export abstract class FabricaPaquetes {
  abstract crearPaquete(): ComponenteMenu;

  entregarPaquete(): ComponenteMenu {
    console.log(`[Cocina] Preparando orden...`);
    const paquete = this.crearPaquete();
    console.log(`[Cocina] ${paquete.getNombre()} está listo para servir.`);
    return paquete;
  }
}
