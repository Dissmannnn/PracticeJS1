function hello(name, age) {
  console.log(`Тип переменной name: ${typeof name}`);
  console.log(`Тип переменной age: ${typeof age}`);

  return `Привет, ${name}! Твой возраст: ${age}`;
}

console.log(hello("Кент", 18));
console.log(hello("Пол кента", 25));
console.log(hello("1/2 от кента", 32));
