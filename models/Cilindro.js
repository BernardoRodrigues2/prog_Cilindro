class Cilindro{
    constructor(raio,altura){
        this.raio = raio
        this.altura = altura
    }

    calcularArea(){
        //Formula: A = 2 × π × r² + 2 × π × r × h
        return 2 * Math.PI * (this.raio * this.raio) + 2 * Math.PI * this.raio * this.altura
    }

    calcularVolume(){
        //Formula: V = π × r² × h
        return Math.PI * (this.raio * this.raio) * this.altura
    }
}

module.exports = Cilindro