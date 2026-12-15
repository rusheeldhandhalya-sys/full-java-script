// //========================================================================================================================================
// // Javascript => object
// //========================================================================================================================================

//  /*
//  object store value in key and value pair
//  and key is in form of string 
//  */

//  // 2 way to create object 

//  const jsUser = {
//     name: 'rusheel',
//     "full name": 'rusheel dhandhalya',
//     age: 22,
//     location: "surat",
//     email: "rusheeldhandhalya@gmail.com",
//     isLoggedin: true,
//     lastloginday: ['tuesday','friday']
//  };

//  const singleton = new Object();

//  console.log(jsUser); // print all object 
//  console.log(singleton); // {} =>  professional way to make object

//  // to access the value from the object (obj.key)

//  console.log(jsUser.name); // rusheel
//  console.log(jsUser["full name"]); // rusheel dhandhalya
//  console.log(jsUser.lastloginday); // ['tuesday','friday']

//  const mySym = Symbol("key1");

//  const userWithSym = {
//     name: "rusheel",
//     [mySym]: "mysecretkey1" // [ ] vagar lakhsho toh normal string bani jashe!
//  };
//  console.log(userWithSym[mySym]); // mysecretkey1

//  // object method Object.freeze(obj) => aa object ne freeze kari deshe ane ema pachi value change nai thay ane ema error pan nai ave 

//  let obj = {
//    name: "rusheel",
//    email: "rusheeldhandhalya@gmail.com"
//  }

//  Object.freeze(obj); // aa akhu  object ne j freeze kari dey che 

//  obj.name = "hina" ;
//  obj.email = "hina@gmail.com";
//  console.log(obj.name);
//  console.log(obj.email);

//  // have mare ema koi ek j field ne j mare change na karva devi hoy to 
// Object.defineProperty(obj, "email" ,{
//    writable: false,
//    configurable: false
// });

// obj.name = "hina";              // Change thai jashe
// obj.email = "hina@gmail.com";   // Change NAHI thay (Silently ignore thashe, strict mode ma error aavshe)

// console.log(obj.name);  // Output: hina
// console.log(obj.email); // Output: rusheeldhandhalya@gmail.com

// /** this keywword use thay che object ni andar j mare e key and value access karvi hoy to jo ema this na lagava ma ave to e let ni object ni bahar find kare che ane na malva par undefine ape che  */

// let profile = {
//    name: "rusheel",
//    age: 23,
//    message: function(){
//       console.log(`${this.name} sends you one message and age is ${this.age}`) // jo ani andar mare object ni value use karvi hati to me this use karyu
//    }
// }

// profile.message(); // aa message akho print karshe 

// /** ama 2 vastu main dhyan rakhva jevi che 
//  * 
//  * 1. jo ama profile.message() karyo to answer male che pan ane hu ek variable ma store karavi ne pachi ene print karvu to message nai male jo ema object.function hashe to j message malshe 
//  */
// let msg = profile.message();
// console.log(msg); // undefined


// /**
//  * 2. object ma function banavti vakhte ema arrow function use karvama ave to ema this use karo to pan e object ni key value use nai kare e object ni bahar e value joshe ane e bahar nai male etle e value ni jagya e undefine 
//  */

// // let obj1 = {
// //    name: "rusheel",
// //    email: "rusheel dhandhalya",
// //    msg: () => {
// //       console.log(`hello my name is ${this.name} and this is my email ${this.email}`); // hello my name is undefined and this is my email undefined
// //    }
// // }

// // obj1.msg();

// // object ma ?. che e jayre obj ma nested object hoy ane kyarek ek ni andar biji oobje che ne e data kyarek na hoy to ene optional karva mate ue thay

// const regularUser = {
//   email: "sam@gmail.com",
//   fullName: {
//     userFullName: {
//       firstName: "Rusheel",
//       lastName: "Dhandhalya"
//     }
//   }
// };

// // Safe access with Optional Chaining (?.)
// console.log(regularUser.fullName?.userFullName?.firstName); // Output: Rusheel
// console.log(regularUser.address?.city);                    // Output: undefined (Error aavine app crash nahi thay!)

// //2. Be Objects ne Merge Karva: Object.assign() vs Spread {...}

// // jyare have 2 object ne concat / merge karva mate assign use thay che 

// let obj1 = {a:1 ,b:2 }
// let obj2 = {c:3 ,d:4 }

// let final = Object.assign(obj1,obj2); // aa khoti rit che karvama ama obj2 no data obj 1 ma jay che obj1  na data ne change kari shake che etle aa safe nathi

// console.log(final);
// console.log(typeof final);

// // aa sachi rite che Object.assign({},obj1,obj2) am karvathi obj1 and 2 na data safe pan rey che ane merge pan thay che 
// let another = Object.assign({},obj1,obj2);
// console.log(another);

// // new spread methods

// let merge = {...obj1 , ...obj2}; // best for the real life project 
// console.log(merge);

// const user1 = {
//   name: "Rusheel",
//   address: { city: "Surat", state: "Gujarat" }
// };

// // Shallow copy banavi
// const user2 = { ...user1 };

// user2.name = "Meet";               // Top-level change -> user1 safe raheshe
// user2.address.city = "Ahmedabad";  // Nested object change -> user1 PAN BADLAI JASHE!

// console.log(user1.name);         // Output: Rusheel (Safe)
// console.log(user1.address.city); // Output: Ahmedabad (TRAP! user1 pan change thai gayu!)

// // SOLUTION (Deep Copy): Modern JS ma structuredClone() vapray che
// const deepCopyUser = structuredClone(user1);
// deepCopyUser.address.city = "Vadodara";
// console.log(user1.address.city); // Output: Ahmedabad (Have original safe rahyu!)

//========================================================================================================================================
// Object.keys(obj) =>  aa object na badha key no array banave che ane ema 

// let number = {a:1,b:2,c:3,d:4}
// console.log(Object.keys(number)); //  [ 'a', 'b', 'c', 'd' ]

// let userprofile = {
//    age: 22,
//    name: {
//       firstname: "rusheel",
//       surname: "dhandhalya"
//    },
//    city: "surat"
// }
// console.log(Object.keys(userprofile)); //[ 'a', 'b', 'c', 'd' ]
//                                        // [ 'age', 'name', 'city' ]

// // Object.values(obj) => aa value no array banavshe ;
// const monthlyExpenses = {
//   rent: 8000,
//   food: 4500,
//   internet: 800,
//   travel: 1200
// };

// // Values no array lai ne sidhu .reduce() lagavi shakay
// const totalExpense = Object.values(monthlyExpenses).reduce((sum, val) => sum + val, 0);
// console.log(totalExpense); // Output: 14500

// // Object.entries() => aa akha object ne nested [key,values] na form ma convert kare che 
// // Object.fromEntries() => aa entry karta bilkul ultu aa array ne object ma convert kare 

// const marks = {
//   maths: 85,
//   physics: 32,
//   coding: 95,
//   english: 70
// };

// // Step 1: Object -> Array of [key, value]
// const entries = Object.entries(marks);
// console.log(entries);
// // Output: [ ['maths', 85], ['physics', 32], ['coding', 95], ['english', 70] ]

// // Step 2: Filter (40 thi vadhare marks wala subjects j rakho)
// const passedEntries = entries.filter(([subject, score]) => score >= 40);

// // Step 3: Array -> Pachu Object banavo
// const passedSubjects = Object.fromEntries(passedEntries);
// console.log(passedSubjects);
// // Output: { maths: 85, coding: 95, english: 70 }


// // obj.hasOwnProperty() vs Object.hasOwn()
// // object ma kai property che e check karva mate eno use thay che ane hal Object.hasOwn() no use thya che e safe che

// const account = { username: "rusheel", balance: 0, isVerified: false };

// // KHOTU: balance 0 che (falsy), etle aa khotu result aapshe
// if (account.balance) {
//   console.log("Balance exists"); // Run nahi thay!
// }

// // SACHU: Check karo ke property potani che ke nahi
// console.log(Object.hasOwn(account, "balance"));    // Output: true
// console.log(Object.hasOwn(account, "isVerified")); // Output: true
// console.log(Object.hasOwn(account, "phone"));      // Output: false

// object destructure 

const course = {
  courseName: "JS in Hindi",
  price: 999,
  courseInstructor: "Hitesh",
  coupon: null
};

// 1. Basic Extraction
const { courseName, price } = course;
console.log(courseName, price); // Output: JS in Hindi 999

// 2. Renaming (Alias) + Default Value
// Backend mathi key nu naam lambu ke snake_case (e.g. course_instructor) aave tyare rename khub kaam aave
const { courseInstructor: instructor, discount = 10 } = course;
console.log(instructor); // Output: Hitesh
console.log(discount);   // Output: 10 (course ma 'discount' nathi etle default 10 lidhu)
// Hidden Trap (null vs undefined): Default value (= 10) khali undefined par j kaam kare che. Jo API mathi value null aave (jem ke upar coupon: null), toh default value apply nahi thay ane output null j aavshe!

const user = {
  id: 101,
  profile: {
    city: "Surat",
    pincode: 395006
  }
};

// Nested value sidhi bahar kadhvi
const { profile: { city } } = user;
console.log(city); // Output: Surat

// TRAP: Jo 'profile' key object ma missing hoy (undefined), toh nested destructuring app crash karshe!
// SAFE WAY: Empty object '= {}' default fallback aapo
const { address: { state = "Gujarat" } = {} } = user;
console.log(state); // Output: Gujarat (Crash vagar safe result!)