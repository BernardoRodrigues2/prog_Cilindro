const rl = require('readline-sync')
const Cilindro = require('./models/Cilindro')

console.log('===========================================================================')
console.log('================== Programa para calculo do Cilindro ======================')
console.log('===========================================================================')
console.log('')

const raio = Number(rl.question('Digite o valor do raio: '))
const altura = Number(rl.question('Digite o valor da altura: '))
console.log('')

const cilindro = new Cilindro(raio,altura)
const area = cilindro.calcularArea()
const volume = cilindro.calcularVolume()

console.log('===========================================================================')
console.log(`O valor do calculo da área do Cilindro é de: ${area.toFixed(2)} `)
console.log(`O valor do calculo do volume do Cilindro é de: ${volume.toFixed(2)} `)
console.log('===========================================================================')