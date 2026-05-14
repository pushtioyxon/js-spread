// ! Nazariya

// // =====================================
// // 📘 SPREAD OPERATOR RULES + EXAMPLES
// // =====================================
// // 👉 array yoki object ichidagi narsalarni “yoyib yuboradi”.

// // =============================
// // 1️⃣ Array spread
// // =============================

// let nums = [1, 2, 3];

// // 👉 array ichidagi elementlarni yoyadi
// console.log(...nums);

// // Natija:
// // 1 2 3

// // =============================
// // 2️⃣ Array birlashtirish
// // =============================

// let arr1 = [1, 2];
// let arr2 = [3, 4];

// // 👉 ikki arrayni birlashtirish
// let result = [...arr1, ...arr2];
// console.log(result);

// // Natija:
// // [1, 2, 3, 4]

// // =============================
// // 3️⃣ Array copy qilish
// // =============================

// let fruits = ["apple", "banana"];

// // 👉 yangi copy array yaratadi
// let copyFruits = [...fruits];

// console.log(copyFruits);

// // =============================
// // 4️⃣ Object spread
// // =============================

// let user = {
//   name: "Ali",
//   age: 20,
// };

// // 👉 object copy qilish
// let copyUser = {
//   ...user,
// };

// console.log(copyUser);

// // =============================
// // 5️⃣ Objectga yangi qiymat qo‘shish
// // =============================

// let user2 = {
//   name: "Sara",
// };

// // 👉 yangi key qo‘shish
// let updatedUser = {
//   ...user2,
//   age: 18,
// };

// console.log(updatedUser);

// // Natija:
// // {
// //   name: "Sara",
// //   age: 18
// // }

// // =============================
// // 6️⃣ Object update qilish
// // =============================

// let user3 = {
//   name: "John",
//   age: 20,
// };

// // 👉 age ni update qilish
// let newUser = {
//   ...user3,
//   age: 25,
// };

// console.log(newUser);

// // =============================
// // 7️⃣ Arrayga element qo‘shish
// // =============================

// let colors = ["red", "blue"];

// // 👉 yangi element qo‘shish
// let newColors = [...colors, "green"];

// console.log(newColors);

// // Natija:
// // ["red", "blue", "green"]

// // =============================
// // 8️⃣ Function + spread
// // =============================

// let numbers = [10, 20, 30];

// function sum(a, b, c) {
//   console.log(a + b + c);
// }

// // 👉 arrayni yoyib functionga yuborish
// sum(...numbers);

// // Natija:
// // 60

// // =============================
// // 9️⃣ Real object example
// // =============================

// let product = {
//   title: "Phone",
//   price: 500,
// };

// // 👉 yangi qiymatlar qo‘shish
// let updatedProduct = {
//   ...product,
//   company: "Apple",
//   stock: true,
// };

// console.log(updatedProduct);

// // =============================
// // 🔥 10️⃣ Real array example
// // =============================

// let oldUsers = [
//   { name: "Ali" },
//   { name: "Sara" },
// ];

// // 👉 yangi user qo‘shish
// let newUsers = [
//   ...oldUsers,
//   { name: "John" },
// ];

// console.log(newUsers);

// ! Amaliyot
// =====================================
// 📘 SPREAD OPERATOR PRACTICE
// =====================================

// =============================
// 1️⃣ Array spread
// =============================

let nums = [1, 2, 3];

// 👉 spread bilan chiqar
// natija: 1 2 3

console.log(...nums);

// =============================
// 2️⃣ Array birlashtirish
// =============================

let arr1 = [1, 2];
let arr2 = [3, 4];

// 👉 spread bilan birlashtir
// natija: [1, 2, 3, 4]

console.log(...arr1, ...arr2);

// =============================
// 3️⃣ Array copy
// =============================

let fruits = ["apple", "banana"];

// 👉 spread bilan copy qil

console.log(...fruits);

// =============================
// 4️⃣ Object spread
// =============================

let user = {
  name: "Ali",
  age: 20,
};

// 👉 spread bilan copy qil

let Copy = {
  ...user,
};

// =============================
// 5️⃣ Objectga yangi qiymat qo‘shish
// =============================

let user2 = {
  name: "Sara",
};

// 👉 spread ishlatib age: 18 qo‘sh

let newVal = {
  ...user2,
  age: 12,
};

console.log(newVal);

// =============================
// 6️⃣ Object update qilish
// =============================

let user3 = {
  name: "John",
  age: 20,
};

// 👉 age ni 25 ga update qil

let updateAge = {
  ...user3,
  age: 21,
};
console.log(updateAge);

// =============================
// 7️⃣ Array ichiga yangi element qo‘shish
// =============================

let colors = ["red", "blue"];

// 👉 spread bilan "green" qo‘sh

let newV = [...colors, "pink"];
// =============================
// 8️⃣ Function argument + spread
// =============================

let numbers = [10, 20, 30];

function sum(a, b, c) {
  console.log(a + b + c);
}

// 👉 spread bilan functionga yubor
sum(...numbers);

// =============================
// 🔥 9️⃣ Real example
// =============================

let product = {
  title: "Phone",
  price: 500,
};

// 👉 spread bilan:
// company: "Apple"
// stock: true
// qo‘sh
let newProduct = {
  ...product,
  company: "Apple",
  stock: true,
};
console.log(newProduct);

// =============================
// 🚀 10️⃣ Challenge
// =============================

let oldUsers = [{ name: "Ali" }, { name: "Sara" }];

// 👉 spread bilan yangi user qo‘sh:
// { name: "John" }
let newUsers =[...oldUsers, {name:"Sevara"}]
console.log(newUsers);
