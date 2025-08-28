import convertirFizzBuzz from "./fizzbuzz";
describe("Fizzbuzz", () => {
    it("Deberia convertir un numero que no es multiplo de 3 ni 5", () => {
        expect(convertirFizzBuzz(1)).toEqual("1");
    });
})