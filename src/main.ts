import {
  FabricaDesayunoTurista,
  FabricaDesayunoEstudiantil,
  FabricaDesayunoCampirano,
} from "./factory/DesayunosFactories.ts";
import { FabricaOrdenPersonalizada } from "./factory/OrdenPersonalizadaFactory.ts";

function simularPuntoDeVenta() {
  console.log("=========================================");
  console.log("         RESTAURANTE LA PIRÁMIDE         ");
  console.log("=========================================\n");
  
  console.log("================= DesayunoTurista =================\n");
  const orden1 = new FabricaDesayunoTurista();
  const paquete1 = orden1.entregarPaquete();
  console.log("Precio Total: $" + paquete1.getPrecio());
  console.log(paquete1);

  console.log("================= DesayunoEstudiantil =================\n");
  const orden2 = new FabricaDesayunoEstudiantil();
  const paquete2 = orden2.entregarPaquete();
  console.log("Precio Total: $" + paquete2.getPrecio());
  console.log(paquete2);

  console.log("================= DesayunoCampirano =================\n");
  const orden3 = new FabricaDesayunoCampirano();
  const paquete3 = orden3.entregarPaquete();
  console.log("Precio Total: $" + paquete3.getPrecio());
  console.log(paquete3);

  
  console.log("\n--- Carta ---");
  const orden4 = new FabricaOrdenPersonalizada();
  const paquete4 = orden4.entregarPaquete();
  console.log("Precio Total: $" + paquete4.getPrecio());
  console.log(paquete4);
}

simularPuntoDeVenta();
