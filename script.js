"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let arr = [1, 2, 3, 4, 5, "tuhin"];
let obj = {
    name: "Tuhin",
    age: 23,
    islogging: true,
    gender: "male"
};
let customer1 = {
    name: 'Tuhin'
};
// require
let customer2 = {
    name: "Tuhin",
    age: 23,
    AccountNo: 1234,
    AadharNo: 1234
};
//readonly
let customer3 = {
    name: "Tuhin",
    age: 23,
    AadharNo: 1234,
    AccountNo: 1234
};
let arr1 = [
    {
        name: "Tuhin",
        age: 23
    },
    {
        name: "Jit",
        age: 34
    }
];
for (let i of arr1) {
    console.log(i.name, i.age);
}
// reutrn type function
function greet(a) {
    console.log(a);
    return a * 10;
}
console.log(greet(10));
// void type
function greet1() {
    console.log("Hii");
}
greet1();
// defulat paremeter
function greet2(name = "Tuhin") {
    console.log(name);
}
greet2();
greet2("Jit");
// optional paremeter
function greet3(name) {
    console.log(name || "Tuhin");
}
greet3();
greet3("Jit");
// arrow function
let arrow = (a, b) => {
    console.log("HII");
    return a + b;
};
console.log(arrow(1, 2));
// callback
function greet4(age, greet7) {
    console.log(age);
}
greet4(10, (age) => {
    console.log(age);
});
// rest parameter
function sum(...a) {
    let sum = 0;
    for (let i of a) {
        sum = sum + i;
    }
    return sum;
}
let ans = sum(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
console.log(ans);
//# sourceMappingURL=script.js.map