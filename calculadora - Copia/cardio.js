function CHA2DS2_VASc() {
         let sexstr = prompt("digite o sexo do paciente\n (M)asculino ou (F)eminino");
              if (sexstr === "m" || sextstr === "M")
                {sex =  0;}
              else if (sexstr === "f" || sexstr === "f")
                { sex = 1}

             else {alert ("resposta invalida, digite novamente")};
        
             let idade = parseInt(prompt("digite a idade do paciente"));
             if (isNaN(idade))
                 {
                 alert("idade invalida, digite novamente");}
                 let id = idade
             if ( idade <= 64) {
                   id = 0;
             } else if (idade >=65 && idade <= 74) {
                 id = 1;
             } else {  id =2;}

             let hf = prompt("paciente tem insuficiencia cardiaca?\n digite (S) para sim e (N) para não");
             {
                if (hf === "s" ||hf === "S") {let hfv = 1;}
                else {  hfv = 0;}
             }
              let hasp = prompt("paciente tem hipertensão arterial?\n digite (S) para sim e (N) para não");
             {
                if (hasp === "s" ||hasp === "S") {let has = 1;}
                else {  has = 0;}
             }
             let diabetes = prompt("paciente tem diabetes\n digite (S) para sim e (N) para não");
                  let DM = diabetes;
             {
                if (diabetes === "s" ||diabetes === "S") {let DM = 1;}
                else {  DM = 0;}
             }

             let Histórico = prompt("paciente tem histórico de AVC, AIT, tromboembolismo?\n digite (S) para sim e (N) para não");
             if (Histórico === "s" || Histórico === "S") {HS = 2;}
                else {  HS = 0;}
            let VascDisease = prompt("paciente tem doença vascular\n digite (S) para sim e (N) para não")
                if(VascDisease === "s" || VascDisease === "S") {VD =1;}
                else { VD =0;}
             let resposta = sex + id + hfv + has + DM + HS + VD;
            alert ("O resultado da avaliação de risco CHA2D2VASc é:" + resposta);
            }
            
             

