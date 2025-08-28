function convertirFizzBuzz(n){
  if (n === 15){
    return "FizzBuzz"
  }
    else if(n % 3 === 0){
      return "Fizz";    
  } else if (n % 5 === 0) {
      return "Buzz";
  }
  return n + "";
}
export default convertirFizzBuzz;