export const calcularEnvio = (montoCompra: number): number => {
    if (montoCompra < 0) {
        throw new Error('El monto de la compra no puede ser negativo');
    }
    if (montoCompra < 50) {
        return 5;
    }
    if (montoCompra <= 100) {
        return 3;
    }
    
    return 0;
};