function convertirFizzBuzz(n){
  const vectorResultante = [];
  for (let indice = 1; indice <= 5; indice++){
    if (indice % 3 === 0 && indice % 5 === 0){
      vectorResultante.push("FizzBuzz");
    }
      else if(indice % 3 === 0){
        vectorResultante.push("Fizz");    
    } else if (indice % 5 === 0) {
        vectorResultante.push("Buzz");
    }else{
        vectorResultante.push(indice + "");
    }
  }
  return vectorResultante;
}
export default convertirFizzBuzz;