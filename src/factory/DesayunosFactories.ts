import { FabricaPaquetes } from './FabricaPaquetes.ts';
import { ComponenteMenu } from '../composite/ComponenteMenu.ts';
import { PaqueteCombo } from '../composite/PaqueteCombo.ts';
import { ProductoIndividual } from '../composite/ProductoIndividual.ts';

export class FabricaDesayunoTurista extends FabricaPaquetes {
  crearPaquete(): ComponenteMenu {
    const paquete = new PaqueteCombo("Desayuno Turista", 100.00, "La opción ideal para empezar el día");
    
    paquete.add(new ProductoIndividual("Jugo o Fruta", 0));
    paquete.add(new ProductoIndividual("Café", 0));
    paquete.add(new ProductoIndividual("Pan tostado", 0));
    paquete.add(new ProductoIndividual("Mantequilla", 0));
    paquete.add(new ProductoIndividual("Mermelada", 0));

    return paquete;
  }
}

export class FabricaDesayunoEstudiantil extends FabricaPaquetes {
  crearPaquete(): ComponenteMenu {
    const paquete = new PaqueteCombo("Desayuno Estudiantil", 120.00);
    
    paquete.add(new ProductoIndividual("Jugo o Fruta", 0));
    paquete.add(new ProductoIndividual("Café o Leche p/nescafé", 0));
    paquete.add(new ProductoIndividual("Hot Cakes", 0));

    return paquete;
  }
}

export class FabricaDesayunoCampirano extends FabricaPaquetes {
  crearPaquete(): ComponenteMenu {
    const paquete = new PaqueteCombo("Desayuno Campirano", 180.00);
    
    paquete.add(new ProductoIndividual("Jugo o Fruta", 0));
    paquete.add(new ProductoIndividual("Café o Leche p/nescafé", 0));
    paquete.add(new ProductoIndividual("Huevos al gusto", 0));
    paquete.add(new ProductoIndividual("Frijoles", 0));

    return paquete;
  }
}
