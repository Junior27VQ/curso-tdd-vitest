import {describe, it, expect} from 'vitest';
import {calcularEnvio} from '../src/envio';

describe('calcularEnvio', () => {
    it('debe cobrar $5 por una compra de $20', () => {
        const resultado = calcularEnvio(20);
        expect(resultado).toBe(5);
    });
    it('debe cobrar $3 para una compra de $70', () => {
        const resultado = calcularEnvio(70);
        expect(resultado).toBe(3);
    });
    it('debe cobrar $0 para una compra de $150', () => {
        const resultado = calcularEnvio(150);
        expect(resultado).toBe(0);
    });
    it('debe lanzar un error para una compra negativa', () => {
        expect(() => calcularEnvio(-20)).toThrow('El monto de la compra no puede ser negativo');
    });
});