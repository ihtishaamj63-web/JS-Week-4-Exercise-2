function sum(number) {
  if (number < 0) {
    return "Please enter a positive integer";
  }

  if (typeof number === "number" && number % 1 === 0) {
    let total = 0;
    for (let i = 0; i <= number; i++) {
      total += i;
    }
    return total;
  } else {
    return "The value passed is not a number";
  }
}

console.log(sum(5));

function factorial(number) {
  if (number < 0) {
    return "Please enter a positive integer";
  }

  if (typeof number === "number" && number % 1 === 0) {
    let result = 1;
    for (let i = 1; i <= number; i++) {
      result *= i;
    }
    return result;
  } else {
    return "The value passed is not a number";
  }
}

console.log(factorial(5));

function funkyMath(...args) {
  if (args.length === 2) {
    return args[1] - args[0];
  } else if (args.length === 3) {
    return args[0] + args[1] + args[2];
  } else if (args.length === 4) {
    return (args[0] + args[1]) / (args[2] + args[3]);
  }
}

console.log(funkyMath(8, 2));
console.log(funkyMath(1, 2, 3));
console.log(funkyMath(8, 2, 3, 5));

let array = [1, 2, 33, 45, 6, 44];
let oddArray = [];

for (let i = 0; i < array.length; i++) {
  if (array[i] % 2 !== 0) {
    oddArray.push(array[i]);
  }
}

oddArray.sort((a, b) => a - b);
console.log(oddArray);

const me = {
  firstName: "John",
  lastName: "Doe",
  age: 20,
  favouriteColour: "blue",
  dreamCar: "Ferrari",
};

me.favouriteFood = "Pizza";

delete me.age;

console.log(me);
