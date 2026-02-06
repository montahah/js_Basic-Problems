// // // function inchToFeet(inch) {
// // //   const feet = inch / 12;
// // //   return feet;
// // // }
// // // const inch = inchToFeet(120);
// // // console.log(inch);

// // // function inchToFeet2(inch) {
// // //   const feetFr = inch / 12;
// // //   const feetNumber = parseInt(feetFr);
// // //   const inchRemaining = inch % 12;
// // //   const result = feetNumber + " ft " + inchRemaining + " inch";
// // //   return result;
// // // }
// // // const inch = inchToFeet2(155);
// // // console.log(inch);

// // // function mileToKilo(mile) {
// // //   const kilo = mile * 1.60934;
// // //   return kilo;
// // // }
// // // const mile = mileToKilo(15);
// // // console.log(mile);

// // // function kiloToMiles(kilo) {
// // //   const mile = kilo * 0.621371;
// // //   return mile;
// // // }
// // // const kilo = kiloToMiles(15);
// // // console.log(kilo);

// // // Calculator
// // // function add(num1, num2) {
// // //   const sum = num1 + num2;
// // //   return sum;
// // // }
// // // function subtract(num1, num2) {
// // //   const sum = num1 - num2;
// // //   return sum;
// // // }
// // // function multiply(num1, num2) {
// // //   const sum = num1 * num2;
// // //   return sum;
// // // }
// // // function divide(num1, num2) {
// // //   const sum = num1 / num2;
// // //   return sum;
// // // }
// // // function calculator(a, b, operator) {
// // //   if (operator === "add") {
// // //     const result = add(a, b);
// // //     return result;
// // //   } else if (operator === "subtract") {
// // //     const result = subtract(a, b);
// // //     return result;
// // //   } else if (operator === "multiply") {
// // //     const result = multiply(a, b);
// // //     return result;
// // //   } else if (operator === "divide") {
// // //     const result = divide(a, b);
// // //     return result;
// // //   } else {
// // //     return "Only 'add', 'subtract', 'multiply','divide', operation is allowed ";
// // //   }
// // // }
// // // const result = calculator(20, 5, "divide");
// // // console.log(result);

// // const phones = [
// //   { name: "samsung", price: 800000, camera: "12mp", color: "black" },
// //   { name: "xiaomi", price: 35000, camera: "12mp", color: "black" },
// //   { name: "oppo", price: 25000, camera: "12mp", color: "black" },
// //   { name: "vivo", price: 30000, camera: "12mp", color: "black" },
// //   { name: "htc", price: 40000, camera: "12mp", color: "black" },
// //   { name: "Iphone", price: 200000, camera: "12mp", color: "black" },
// // ];
// // function getCheapest(phones) {
// //   let min = phones[0];
// //   for (const phone of phones) {
// //     if (phone.price < min.price) {
// //       min = phone;
// //     }
// //   }
// //   return min;
// // }
// // const cheap = getCheapest(phones);
// // console.log("Cheapest Phone", cheap);

// // function getCheapest1(phones) {
// //   let max = phones[0];
// //   for (const phone of phones) {
// //     if (phone.price > max.price) {
// //       max = phone;
// //     }
// //   }
// //   return max;
// // }
// // const high = getCheapest1(phones);
// // console.log("Highest Phone", high);

// // Discount
// let a = 200;
// if (a <= 200) {
//   const total = a * 100;
//   console.log(total);
// }

const products = [
  { name: "shampoo", price: 300, quantity: 2 },
  { name: "chiruni", price: 100, quantity: 3 },
  { name: "shirt", price: 700, quantity: 5 },
  { name: "pant", price: 1200, quantity: 1 },
];
function cartTotal(products) {
  let total = 0;
  for (const product of products) {
    const thisProductCost = product.price * product.quantity;
    total = total + thisProductCost;
  }
  return total;
}
const cost = cartTotal(products);
console.log("Total Cost: ", cost);
