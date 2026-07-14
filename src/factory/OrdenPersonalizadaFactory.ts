import { FabricaPaquetes } from './FabricaPaquetes.ts';
import { ComponenteMenu } from '../composite/ComponenteMenu.ts';
import { PaqueteCombo } from '../composite/PaqueteCombo.ts';
import { ProductoIndividual } from '../composite/ProductoIndividual.ts';

export class FabricaOrdenPersonalizada extends FabricaPaquetes {
  crearPaquete(): ComponenteMenu {
    const paquete = new PaqueteCombo("Orden Personalizada", null, "Armado a la carta");
    
    paquete.add(new ProductoIndividual("Cemita de Milanesa", 95.00));
    paquete.add(new ProductoIndividual("Capuchino Cajeta", 45.00));
    paquete.add(new ProductoIndividual("Pastel Cuatro Chocolates", 55.00));

    return paquete;
  }
}
