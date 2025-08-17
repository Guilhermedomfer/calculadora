function PercentilPesoParaIdadeeZscore() {
    let pesoStr = prompt('Digite o peso da criança em kg:');
    if (pesoStr === null) return;
    let peso = parseFloat(pesoStr);


    let idadeStr = prompt('Digite a idade da criança em meses:');
    if (idadeStr === null) return;
    let idade = parseInt(idadeStr, 10);


    if (isNaN(peso) || isNaN(idade) || peso <= 0 || idade <= 0) {
        alert('Por favor, digite valores válidos para peso e idade.');
        return;
    }

    // Tabela de percentis fictícia para exemplo
    const percentis = {
        0:   {p3: 2.5,  p15: 3.0,  p50: 3.3,  p85: 3.9,  p97: 4.4},
        1:   {p3: 3.4,  p15: 3.9,  p50: 4.5,  p85: 5.1,  p97: 5.7},
        2:   {p3: 4.5,  p15: 5.1,  p50: 5.5,  p85: 6.1,  p97: 6.8},
        3:   {p3: 5.3,  p15: 5.9,  p50: 6.4,  p85: 7.0,  p97: 7.7},
        4:   {p3: 5.9,  p15: 6.5,  p50: 7.0,  p85: 7.7,  p97: 8.5},
        5:   {p3: 6.4,  p15: 7.0,  p50: 7.5,  p85: 8.2,  p97: 9.1},
        6:   {p3: 6.8,  p15: 7.4,  p50: 7.9,  p85: 8.7,  p97: 9.6},
        7:   {p3: 7.1,  p15: 7.7,  p50: 8.3,  p85: 9.1,  p97:10.1},
        8:   {p3: 7.4,  p15: 8.0,  p50: 8.6,  p85: 9.4,  p97:10.5},
    };

    const zScorePesoIdadeMeninos = {
        0:  { z_3: 1.9, z_2: 2.1, z_1: 2.5, z0: 3.3, z1: 4.2, z2: 5.0, z3: 5.9 },
        1:  { z_3: 2.6, z_2: 2.9, z_1: 3.4, z0: 4.5, z1: 5.8, z2: 6.9, z3: 8.0 },
        2:  { z_3: 3.4, z_2: 3.9, z_1: 4.5, z0: 5.6, z1: 6.9, z2: 8.1, z3: 9.2 },
        3:  { z_3: 4.1, z_2: 4.7, z_1: 5.4, z0: 6.4, z1: 7.7, z2: 8.9, z3: 10.1 },
        4:  { z_3: 4.7, z_2: 5.3, z_1: 6.1, z0: 7.0, z1: 8.3, z2: 9.6, z3: 10.9 },
        5:  { z_3: 5.2, z_2: 5.8, z_1: 6.7, z0: 7.5, z1: 8.9, z2:10.3, z3:11.6 },
        6:  { z_3: 5.6, z_2: 6.2, z_1: 7.1, z0: 7.9, z1: 9.3, z2:10.8, z3:12.3 },
        7:  { z_3: 5.9, z_2: 6.5, z_1: 7.5, z0: 8.3, z1: 9.8, z2:11.4, z3:13.0 },
        8:  { z_3: 6.2, z_2: 6.8, z_1: 7.8, z0: 8.6, z1:10.2, z2:11.9, z3:13.6 },
        9:  { z_3: 6.4, z_2: 7.0, z_1: 8.0, z0: 8.9, z1:10.5, z2:12.3, z3:14.1 },
        10: { z_3: 6.6, z_2: 7.2, z_1: 8.3, z0: 9.2, z1:10.8, z2:12.7, z3:14.6 },
        11: { z_3: 6.8, z_2: 7.4, z_1: 8.5, z0: 9.4, z1:11.1, z2:13.0, z3:15.0 },
        12: { z_3: 7.0, z_2: 7.6, z_1: 8.7, z0: 9.6, z1:11.3, z2:13.3, z3:15.4 }
    };


    // Buscar idade mais próxima
    let idadePercentil = idadeMaisProxima(percentis, idade);
    let idadeZscore = idadeMaisProxima(zScorePesoIdadeMeninos, idade);


    let percentil = percentis[idadePercentil];
    let zScore = zScorePesoIdadeMeninos[idadeZscore];


    if (!percentil || !zScore) {
        alert('Idade não encontrada na tabela.');
        return;
    }


    // Encontrar o percentil mais próximo do peso
    let percentilMaisProximo = null;
    let nomePercentil = '';
    let menorDiferenca = Infinity;
    for (let chave in percentil) {
        let diferenca = Math.abs(peso - percentil[chave]);
        if (diferenca < menorDiferenca) {
            menorDiferenca = diferenca;
            percentilMaisProximo = percentil[chave];
            nomePercentil = chave;
        }
    }


    // Encontrar o z-score mais próximo do peso
    let zScoreMaisProximo = null;
    let nomeZScore = '';
    menorDiferenca = Infinity;
    for (let chave in zScore) {
        let diferenca = Math.abs(peso - zScore[chave]);
        if (diferenca < menorDiferenca) {
            menorDiferenca = diferenca;
            zScoreMaisProximo = zScore[chave];
            nomeZScore = chave;
        }
    }


    alert(
        `Percentil mais próximo: ${nomePercentil.toUpperCase()} (${percentilMaisProximo})\n` +
        `Z-score mais próximo: ${nomeZScore} (${zScoreMaisProximo})`
    );
}


function PercentilAlturaParaIdadeZscore() {
    let alturaStr = prompt('Digite a altura da criança em cm:');
    if (alturaStr === null) return;
    let altura = parseFloat(alturaStr);


    let idadeStr = prompt('Digite a idade da criança em meses:');
    if (idadeStr === null) return;
    let idade = parseInt(idadeStr, 10);


    if (isNaN(altura) || isNaN(idade) || altura <= 0 || idade <= 0) {
        alert('Por favor, digite valores válidos para altura e idade.');
        return;
    }


    // Tabela de percentis
    const percentisAltura = {
  0: {
    P3: 46.3, P5: 47.0, P10: 48.0, P15: 48.6, P25: 49.6, P50: 51.3,
    P75: 53.0, P85: 53.9, P90: 54.4, P95: 55.3, P97: 55.9
  },
  1: {
    P3: 50.8, P5: 51.5, P10: 52.5, P15: 53.0, P25: 54.0, P50: 55.6,
    P75: 57.2, P85: 58.1, P90: 58.6, P95: 59.5, P97: 60.1
  },
  2: {
    P3: 54.4, P5: 55.1, P10: 56.1, P15: 56.6, P25: 57.6, P50: 59.1,
    P75: 60.7, P85: 61.5, P90: 62.1, P95: 63.0, P97: 63.6
  },
  3: {
    P3: 57.3, P5: 58.0, P10: 59.0, P15: 59.5, P25: 60.5, P50: 62.0,
    P75: 63.6, P85: 64.5, P90: 65.0, P95: 65.9, P97: 66.5
  },
  4: {
    P3: 59.7, P5: 60.4, P10: 61.4, P15: 61.9, P25: 62.9, P50: 64.4,
    P75: 66.0, P85: 66.9, P90: 67.4, P95: 68.3, P97: 68.9
  },
  5: {
    P3: 61.7, P5: 62.4, P10: 63.4, P15: 63.9, P25: 64.9, P50: 66.4,
    P75: 68.0, P85: 68.9, P90: 69.4, P95: 70.3, P97: 70.9
  },
  6: {
    P3: 63.3, P5: 64.0, P10: 65.0, P15: 65.5, P25: 66.5, P50: 67.6,
    P75: 69.2, P85: 70.1, P90: 70.6, P95: 71.5, P97: 72.1
  }
};


    const zScoreAlturaIdadeMeninos = {
  0:   { "-3": 46.1, "-2": 47.9, "-1": 49.8, "0": 51.7, "+1": 53.7, "+2": 55.6, "+3": 57.6 },
  6:   { "-3": 61.6, "-2": 63.3, "-1": 65.1, "0": 67.6, "+1": 69.2, "+2": 71.0, "+3": 72.8 },
  12:  { "-3": 68.1, "-2": 70.1, "-1": 72.0, "0": 74.0, "+1": 75.9, "+2": 77.9, "+3": 79.8 },
  24:  { "-3": 79.4, "-2": 81.7, "-1": 83.9, "0": 86.4, "+1": 88.6, "+2": 90.9, "+3": 93.1 },
  36:  { "-3": 87.4, "-2": 90.0, "-1": 92.6, "0": 95.2, "+1": 97.8, "+2": 100.4, "+3": 102.9 },
  48:  { "-3": 94.2, "-2": 97.0, "-1": 99.8, "0": 102.7, "+1": 105.5, "+2": 108.3, "+3": 111.1 },
  60:  { "-3": 100.0, "-2": 103.0, "-1": 106.0, "0": 109.2, "+1": 112.2, "+2": 115.2, "+3": 118.2 }
};


    // Buscar idade mais próxima
    let idadePercentil = idadeMaisProxima(percentisAltura, idade);
    let idadeZscore = idadeMaisProxima(zScoreAlturaIdadeMeninos, idade);


    let percentil = percentisAltura[idadePercentil];
    let zScore = zScoreAlturaIdadeMeninos[idadeZscore];


    if (!percentil || !zScore) {
        alert('Idade não encontrada na tabela.');
        return;
    }


    // Encontrar o percentil mais próximo da altura
    let percentilMaisProximo = null;
    let nomePercentil = '';
    let menorDiferenca = Infinity;
    for (let chave in percentil) {
        let diferenca = Math.abs(altura - percentil[chave]);
        if (diferenca < menorDiferenca) {
            menorDiferenca = diferenca;
            percentilMaisProximo = percentil[chave];
            nomePercentil = chave;
        }
    }


    // Encontrar o z-score mais próximo da altura
    let zScoreMaisProximo = null;
    let nomeZScore = '';
    menorDiferenca = Infinity;
    for (let chave in zScore) {
        let diferenca = Math.abs(altura - zScore[chave]);
        if (diferenca < menorDiferenca) {
            menorDiferenca = diferenca;
            zScoreMaisProximo = zScore[chave];
            nomeZScore = chave;
        }
    }


    alert(
        `Percentil mais próximo: ${nomePercentil.toUpperCase()} (${percentilMaisProximo})\n` +
        `Z-score mais próximo: ${nomeZScore} (${zScoreMaisProximo})`
    );
}

function ApgarScore() {
       let FCstr =(prompt("Como estão os batimentos cardiacos? \n se >100 digite = 2 \n se <100 digite =1\n se ausente digite =0"));
       if (FCstr === null) return; 
       let FC = parseInt(FCstr);
       if (isNaN(FC) ||  FC<=0 || FC > 2) {
           alert('Por favor, digite um valor válido.');
           return;}
       
       let FRst =prompt("Como está a respiração do bebe\n se regular digite = 2 \n se irregular digite =1\n se não respira digite =0" );
     if (FRst === null) return; 
       let FR = parseInt(FRst);
       {if (isNaN(FR) ||  FR<=0 || FR > 2) {
        alert('Por favor, digite um valor válido.');
        return;} }
       let must = prompt("Como está  o tonus muscular? \n se presente digite = 2 \n  se fraco digite =1\n se ausente digite =0");
 if (must === null) return;
 let mu = parseInt(must); 
       {if (isNaN(mu) ||  mu<=0 || mu > 2) {
        alert('Por favor, digite um valor válido.');
        return;} }
       let apst = prompt("como está a perfusão? \n se bem perfundido digite = 2 \n  se extremidades cianoticas digite =1\n se cianotico digite =0 ");
 if (apst === null) return; 
       let ap = parseInt(apst);
       {if (isNaN(ap) ||  ap<=0 || ap > 2) {
        alert('Por favor, digite um valor válido.');
        return;} }
       let irst = prompt("Como está a resposta a estimulos? \n se chora digite = 2 \n se pouco choro digite =1\n se não responde digite =0 ");
 if (irst === null) return; 
       let ir = parseInt(irst);
       {if (isNaN(ir) ||  ir<=0 || ir > 2) {
        alert('Por favor, digite um valor válido.');
        return;} }
       let resposta = (FC + FR + mu + ap + ir);
       alert("O escore de Apgar é: " + resposta);
    }



       


