function indiceDeMassaCorporal() {
    let peso = prompt('Digite seu peso em kg:');
    if (peso === null) return; // User pressed Cancel
    peso = parseFloat(peso);


    let altura = prompt('Digite sua altura em metros:');
    if (altura === null) return; // User pressed Cancel
    altura = parseFloat(altura);


    if (peso <= 0 || altura <= 0 || isNaN(peso) || isNaN(altura)) {
        alert('peso e altura devem ser maiores que zero.');
    } else {
        let imc = peso / (altura * altura);
        alert(`seu IMC é ${imc.toFixed(2)},`)
        if (imc < 18.5) {
            alert('Você está abaixo do peso.');
        } else if (imc >= 18.5 && imc < 24.9) {
            alert('Você está com peso normal.');
        } else if (imc >= 25 && imc < 29.9) {
            alert('Você está com sobrepeso.');
        } else {
            alert('Você está obeso.');
    }
}
}

function calcularTaxaMetabolicaBasal() {
    let pesoStr = prompt('Digite seu peso em kg:');
    if(pesoStr == null) return;
    let peso = parseFloat(pesoStr);


    if (isNaN(peso) || peso <=0) {
        alert('Por favor, digite um peso válido.');
        return;
    }


    let alturaStr = prompt('Digite sua altura em metros:');
    if (alturaStr === null) return;
    let altura = parseFloat(alturaStr);
    if (isNaN(altura) || altura <= 0) {
        alert('Por favor, digite uma altura válida.');
        return;
    }


    let taxaMetabolicaBasal = 10 * peso + 6.25 * altura - 5 * idade + 5;
    alert(`Sua Taxa Metabólica Basal é ${taxaMetabolicaBasal.toFixed(2)} kcal/dia.`);
}

