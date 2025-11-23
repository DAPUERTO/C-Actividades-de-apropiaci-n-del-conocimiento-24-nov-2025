//a) Manipulación de Arreglos
//a. Cree un arreglo llamado verduras con al menos 4 elementos.
//b. Realice las siguientes operaciones y muestre el resultado en consola después
//de cada una:
//push() // agregar un nuevo elemento al final
//pop() // eliminar el último elemento
//unshift() // agregar un nuevo elemento al inicio
//shift() // eliminar el primer elemento
//c. Finalmente, muestre cuántos elementos contiene el arreglo usando length.

const verduras = ["cebolla", "tomate", "lechuga", "zanahoria"];

verduras.push("apio");
console.log(`Se agrego el apio al final del arreglo: ${verduras}`);

verduras.pop();
console.log(`Se elimino el ultimo elemento del arreglo: ${verduras}`);

verduras.unshift("brocoli");
console.log(`Se agrego el brocoli al inicio del arreglo: ${verduras}`);

verduras.shift();
console.log(`Se elimino el primer elemento del arreglo: ${verduras}`);


console.log(`La cantidad de elementos en el arreglo son: ${verduras.length}`);