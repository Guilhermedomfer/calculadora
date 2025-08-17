function calcularAnionGap() {
    let naStr = prompt('Digite o valor de Na+:');
    if (naStr === null) return;
    let na = parseFloat(naStr);


    let clStr = prompt('Digite o valor de Cl-:');
    if (clStr === null) return;
    let cl = parseFloat(clStr);


    let hco3Str = prompt('Digite o valor de HCO3-:');
    if (hco3Str === null) return;
    let hco3 = parseFloat(hco3Str);


    if (isNaN(na) || isNaN(cl) || isNaN(hco3)) {
        alert('Por favor, digite valores válidos.');
        return;
    }


    let anionGap = na - (cl + hco3);
    alert(`O anion gap é ${anionGap}.`);
}


function calcularSodioCorrigido() {
    let glicoseStr = prompt('Digite o valor da glicose (mg/dL):');
    if (glicoseStr === null) return;
    let glicose = parseFloat(glicoseStr);


    if (isNaN(glicose)) {
        alert('Por favor, digite um valor válido para a glicose.');
        return;
    }
    let naStr = prompt('Digite o valor de Na+ (mEq/L):');
    if (naStr === null) return;
    let na = parseFloat(naStr);


    if (isNaN(na)) {
        alert('Por favor, digite um valor válido para o Na+.');
        return;
    }


    let naCorrigido = na + (0.016 * (glicose - 100));
    alert(`O Na+ corrigido é ${naCorrigido.toFixed(2)} mEq/L.`);
}


function OsmolaridadePlasmatica() {
let naStr = prompt ('Digite o valor de Na+');
            if(naStr === null) return;
            let na = parseFLloar(naStr);
            if (isNaN(na)) {
        alert('Por favor, digite um valor válido para o Na+.');
        return; }




             let glicoseStr = prompt('Digite o valor da glicose (mg/dL):');
    if (glicoseStr === null) return;
    let glicose = parseFloat(glicoseStr);
     if (isNaN(glicose)) {
        alert('Por favor, digite um valor válido para a glicose.');
        return;
     }


    let ureiaStr = prompt ('Digite o valor de Na+');
        if(ureiaStrStr === null) return;
        let ureia = parseFloat(ureiaStr);
 if (isNaN(ureia)) {
        alert('Por favor, digite um valor válido para a ureia.');
        return;
 }


 let osmolaridade = (2* na) + (glicose/18) + (ureia/ 6);
 alert (`osmolaridade = ${osmolaridade}`)
     }


      function ClearanceCreatininaF() {


 let peso = prompt('Digite o peso em kg:');
    if (peso === null) return; // User pressed Cancel
    peso = parseFloat(peso);
    if(isNaN(peso)) {
      alert('PorFavor,digite um valor valido para peso')
      return;
    }  
    let idade = prompt('Digite a idade:');
    if (idade === null) return; // User pressed Cancel
    idade = parseFloat(idade);
    if (isNaN(idade)) {
      alert('Por favor, digite uma idade valida');
    }



 let creatininaStr = prompt ('Digite o valor da creatinina');
        if(creatininaStr === null) return;
        let creatinina = parseFloat(creatininaStr);
 if (isNaN(creatinina)) {
        alert('Por favor, digite um valor válido para a creatinina.');

 }
 
let Clearance = ((140- idade) * peso * 0,82) / (creatinina * 72)
alert (`Clearance de creatinina =${Clearance} `)
}   


