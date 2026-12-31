export const calcularEnvio = (montoCompra: number): number => {
    if (montoCompra < 50) {
        return 5;
    }
    if (montoCompra <= 100) {
        return 3;
    }
    return 0;
};