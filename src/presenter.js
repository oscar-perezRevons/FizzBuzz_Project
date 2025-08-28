import convertirFizzBuzz from "./fizzbuzz.js";

document.getElementById('fizzbuzz-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const numero = Number(document.getElementById('fizzbuzz-numero').value);
    const resultado = convertirFizzBuzz(numero);
    document.getElementById('fizzbuzz-resultado').textContent = resultado.join(', ');
});