import convertirFizzBuzz from "./fizzbuzz";
describe("Fizzbuzz", () => {
    /*it("Deberia convertir un numero que no es multiplo de 3 ni 5", () => {
        expect(convertirFizzBuzz(1)).toEqual("1");
    });

    it("Deberia convertir culquier numero que no es multiplo de 3 ni 5", () => {
        expect(convertirFizzBuzz(8)).toEqual("8");
    });

    it("Deberia convertit el numero 3 a Fizz", () => {
        expect(convertirFizzBuzz(3)).toEqual("Fizz");
    });

    it("Deberia convertit un numero multiplo de 3 a Fizz", () => {
        expect(convertirFizzBuzz(3)).toEqual("Fizz");
    });

    it("Deberia convertir el numero 5 a Buzz", () => {
        expect(convertirFizzBuzz(5)).toEqual("Buzz");
    });

    it("Deberia convertir un numero multiplo de 5 a Buzz", () => {
        expect(convertirFizzBuzz(5)).toEqual("Buzz");
    });

    it("Deberia convertir el numero 15 a FizzBuzz porque es multiplo de los numeros 3 y 5", () => {
        expect(convertirFizzBuzz(15)).toEqual("FizzBuzz");
    });

    it("Deberia convertir un nummero cualquiera a FizzBuzz si este numero es multiplo de los numeros 3 y 5", () => {
        expect(convertirFizzBuzz(15)).toEqual("FizzBuzz");
    });*/

    it("Deberia generar toda la secuencia de numeros y clasificarlos correctamente dado el numero 5 por el usuario", () => {
        expect(convertirFizzBuzz(5)).toEqual(["1", "2", "Fizz", "4", "Buzz"]);
    });

    it("Deberia generar toda la secuencia de numeros y clasificarlos correctamente dado cualquier numero ingresado por el usuario desde teclado", () => {
        expect(convertirFizzBuzz(10)).toEqual(["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz"]);
    });
})