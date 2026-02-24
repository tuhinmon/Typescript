class person {
     age : number;
     name : string;
     constructor(age:number,name:string){
        this.age  = age;
        this.name = name
     }
}
class child extends person{
    islogging : boolean;
    accountno : number;
    constructor(age:number,name:string,islogging:boolean,accountno:number){
      super(age,name);
      this.islogging = islogging;
      this.accountno = accountno
    }
}
let obj1 = new person(23,"tuhin");
let obj2 = new person(24,"jit");
console.log(obj1);
console.log(obj2);
let obj3 = new child(23,"tuhin",true,123456789);
let obj4 = new child(24,"jit",false,987654321);
console.log(obj3);
console.log(obj4);
class customer {
   public name : string;
   public age : number;
   public blance : number;
   constructor(name : string, age : number,blance : number){
      this.age = age;
      this.name = name;
      this.blance = blance;
   }
   ptint():void {
       console.log(this.age);
       
   }
}
let obj = new customer("tuhin",23,123456789);
console.log(obj);
function prtint<T>(a:T):T{
   // console.log(a);
   return a;
}
console.log(prtint(12));
console.log(prtint("Tuhin"));
console.log(prtint([1,2,3,4,5]));
console.log(prtint(['T','U','H']));





