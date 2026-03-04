const resultado = document.getElementById('resultado')
const altura = document.getElementById('altura')
const peso = document.getElementById('peso')

const calcIMC = () => {

    //Verificação caso altura ou peso estiver diferente de vazio, Fazer o calculo
    if(altura.value != '' && peso.value != ''){
        const imc = (peso.value / (altura.value * altura.value)).toFixed(2)
        let classificacao = ''

        //Condicões para cada IMC
        if(imc < 18.5){
            classificacao ='Abaixo do peso'
        }else if (imc < 25){
            classificacao = 'Peso normal'
        }else if (imc < 30){
            classificacao = 'Acima do peso '
        }else if (imc < 35){
            classificacao = 'Obesidade Grau 1'
        }else if (imc < 41){
            classificacao = 'Obesidade Grau 2'
        }else{
            classificacao = 'Obesidade Grau 3'
        }

        resultado.innerHTML = `IMC: ${imc} (${classificacao})`
    } else{
        //Caso algum campo vazio 
        resultado.innerHTML = 'Preencha os campos'
    }
}