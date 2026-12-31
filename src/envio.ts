export const calcularEnvio = (montoCompra: number): number => {
    if (montoCompra < 50) {
        return 5;
    }
    return 0;
};