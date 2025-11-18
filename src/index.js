class hero {
	constructor(nome,idade,tipo) {
    	this.nome = nome;
    	this.idade = idade;
    	this.tipo = tipo;
	}
	atacar(){
    	let ataque = "";
        
        if (this.tipo === "mago"){
        ataque = "magia";
        }
        
         else  if (this.tipo === "guerreiro"){
        ataque = "espada";
        }
        
         else if (this.tipo === "bruxo"){
        ataque = "magia negra";
        }
        
         else if (this.tipo === "berserker"){
        ataque = "furia";
        }
        
        else if (this.tipo === "ninja"){
        ataque = "shuriken";
        }
		console.log(`o ${this.tipo} atacou usando ${ataque}`);
	}
}

const heroi1 = new hero("Teuzinho",28,"berserker");
heroi1.atacar();

const heroi2 = new hero("Ana",25,"mago");
heroi2.atacar();

const heroi3 = new hero("Romario",58,"bruxo");
heroi3.atacar();

const heroi4 = new hero("Maria",56,"guerreiro");
heroi4.atacar();