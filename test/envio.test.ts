import {describe, it, expect} from 'vitest';
import {calcularEnvio} from '../src/envio';

describe('calcularEnvio', () => {
    it('debe cobrar $5 por una compra de $20', () => {
        const resultado = calcularEnvio(20);
        expect(resultado).toBe(5);
    });
});