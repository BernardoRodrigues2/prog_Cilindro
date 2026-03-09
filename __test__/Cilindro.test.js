const Cilindro = require('../models/Cilindro')

describe('Teste Unitario da classe Cilindro', ()=>{
    test('Teste de calculo da área do Cilindro', ()=>{
        const raio = 5
        const altura = 5 
        
        const cilindro = new Cilindro(raio,altura)
        const area = cilindro.calcularArea()

        expect(area).toBeCloseTo(cilindro.calcularArea(), 3)
    })

    test('Teste de calculo do volume do Cilindro', ()=>{
        const raio = 5
        const altura = 5 
        
        const cilindro = new Cilindro(raio,altura)
        const volume = cilindro.calcularVolume()

        expect(volume).toBeCloseTo(cilindro.calcularVolume(), 3)
    })
})