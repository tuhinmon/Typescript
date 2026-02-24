"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class person {
    age;
    name;
    constructor(age, name) {
        this.age = age;
        this.name = name;
    }
}
class child extends person {
    islogging;
    accountno;
    constructor(age, name, islogging, accountno) {
        super(age, name);
        this.islogging = islogging;
        this.accountno = accountno;
    }
}
let obj1 = new person(23, "tuhin");
let obj2 = new person(24, "jit");
console.log(obj1);
console.log(obj2);
let obj3 = new child(23, "tuhin", true, 123456789);
let obj4 = new child(24, "jit", false, 987654321);
console.log(obj3);
console.log(obj4);
class customer {
    name;
    age;
    blance;
    constructor(name, age, blance) {
        this.age = age;
        this.name = name;
        this.blance = blance;
    }
    ptint() {
        console.log(this.age);
    }
}
let obj = new customer("tuhin", 23, 123456789);
console.log(obj);
function prtint(a) {
    // console.log(a);
    return a;
}
console.log(prtint(12));
console.log(prtint("Tuhin"));
console.log(prtint([1, 2, 3, 4, 5]));
console.log(prtint(['T', 'U', 'H']));
//# sourceMappingURL=class.js.map