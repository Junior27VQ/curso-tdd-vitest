const UMBRAL_ENVIO_GRATIS = 100;
const UMBRAL_ENVIO_REDUCIDO = 50;

const TARIFA_ENVIO_BASE = 5;
const TARIFA_ENVIO_REDUCIDO = 3;
const TARIFA_ENVIO_GRATIS = 0;

export function calcularEnvio(montoCompra: number): number {
  if (montoCompra < 0) {
    throw new Error("El monto de la compra no puede ser negativo.");
  }

  if (montoCompra < UMBRAL_ENVIO_REDUCIDO) {
    return TARIFA_ENVIO_BASE;
  }

  if (montoCompra <= UMBRAL_ENVIO_GRATIS) {
    return TARIFA_ENVIO_REDUCIDO;
  }

  return TARIFA_ENVIO_GRATIS;
}
