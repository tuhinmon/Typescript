let arr : (string | number)[] = [1,2,3,4,5,"tuhin"];
// optional concept
interface person {
   name : string,
   age : number,
   islogging : boolean,
   gender : string,
   aadhar?: number
}
let obj : person ={
    name : "Tuhin",
    age : 23,
    islogging : true,
    gender : "male"
}
// partial 
interface customer {
    name : string,
    age : number,
    AccountNo : number
}
interface customer {
     AadharNo : number
}
let customer1 : Partial<customer> = {
    name : 'Tuhin'
}
// require
let customer2 : Required<customer> = {
    name : "Tuhin",
    age : 23,
    AccountNo : 1234,
    AadharNo : 1234
}
//readonly
let customer3 : Readonly<customer> = {
      name : "Tuhin",
      age : 23,
      AadharNo : 1234,
      AccountNo : 1234
}
let arr1 : {name : string, age : number}[] = [
   {
    name : "Tuhin",
    age : 23
   },
   {
    name : "Jit",
    age : 34
   }
]
for(let i of arr1){
     console.log(i.name,i.age);
}
// reutrn type function
function greet(a:number) : number{
    console.log(a);
    return a*10;
}
console.log(greet(10));
// void type
function greet1():void{
    console.log("Hii");
}
greet1();
 // defulat paremeter
 function greet2 (name : string = "Tuhin"){
    console.log(name);  
 }
 greet2();
 greet2("Jit");

// optional paremeter
function greet3 (name ?:string){
    console.log(name || "Tuhin");
}
greet3();
greet3("Jit")

// arrow function
let arrow = (a :number, b:number): number => {
    console.log("HII");
    return a + b;
};
console.log(arrow(1,2));
// callback
function greet4(age:number,greet7:(age:number)=>void):void{
    console.log(age);
}
greet4(10,(age:number)=>{
    console.log(age);
})
// rest parameter
function sum(...a:number[]) :number{
     let sum : number = 0;
    for(let i of a){
        sum = sum + i;
    }
    return sum
}
let ans:number = sum(1,2,3,4,5,6,7,8,9,10);
console.log(ans);
