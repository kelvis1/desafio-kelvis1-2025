import { animais, brinquedoOficiais } from "./lista";
/**
 * Classe que representa o abrigo de animais e suas operações.
 */
 class AbrigoAnimais {

  constructor() {
    /**
     * lista de animais e conjuntos de brinquedos disponíveis.
     */
    this.animais = animais;
    this.brinquedoOficiais = brinquedoOficiais;
  }

  /**
   * Verifica se a lista aparcem os brinquedos favoritos e se está na ordem correta.
   */

  temBrinquedosNaOrdem(brinquedosPessoa, favoritos) {
    let idx = 0;
    for (let brinquedo of brinquedosPessoa) {
      if (brinquedo === favoritos[idx]) {
        idx++;
        if (idx === favoritos.length) return true;
      }
    }
    return false;
  }
/**
 * Determina quais pessoas ficam com cada animal e aplica as regras de adoção.
 */
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    let listaP1 = brinquedosPessoa1.split(",");
    let listaP2 = brinquedosPessoa2.split(",");
    let listaAnimais = ordemAnimais.split(",");


    // Animais que voltam para o abrigo ;( 
    for (let animal of listaAnimais) {
      if (!this.animais[animal]) {
        return { erro: "Animal inválido" };
      }
    }
    let setAnimais = new Set(listaAnimais);
    if (setAnimais.size !== listaAnimais.length) {
      return { erro: "Animal inválido" };
    }

  
    let adotadosP1 = [];
    let adotadosP2 = [];
    let resultado = [];

    for (let animal of listaAnimais) {
      let { tipo, favoritos } = this.animais[animal];

      let podeP1 = false;
      let podeP2 = false;

      // Regra pro jabuti loco
      if (animal === "Loco") {
        if (adotadosP1.length > 0) podeP1 = true;
        if (adotadosP2.length > 0) podeP2 = true;
      } else {
        podeP1 = this.temBrinquedosNaOrdem(listaP1, favoritos);
        podeP2 = this.temBrinquedosNaOrdem(listaP2, favoritos);
      }
      
      // Regra de decisão
      let destino = "abrigo";
      if (podeP1 && !podeP2 && adotadosP1.length < 3) {
        destino = "pessoa 1";
        adotadosP1.push(animal);
      } else if (!podeP1 && podeP2 && adotadosP2.length < 3) {
        destino = "pessoa 2";
        adotadosP2.push(animal);
      } else if (podeP1 && podeP2) {
        // Empate vai pro abrigo, (gatos não dividem, os outros também vão pro abrigo) 
        destino = "abrigo";
      }

      resultado.push(`${animal} - ${destino}`);
    }
    
    resultado.sort();

    return { lista: resultado };
  }
}

export { AbrigoAnimais as AbrigoAnimais };

