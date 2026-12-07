let score = 33;

// this is one of the methods to find the data type of the any variable ==> typeof variable
// console.log(typeof score); // ans : Number 
// console.log(typeof (score));

// now we are converting this number to string 

// let strnum = String(score);
// console.log("====> type changed ",typeof strnum);
// console.log("========================================================================");
// with this we can convert the data type 

// ======================================================================================================

// let name = "rusheel";
// console.log("value of the variable which is want to convert ===> ",name);
// console.log("data type of value which want to convert ====> ",typeof name);

// let strname = Number(name);
// console.log("converted value ====> ",strname);
// console.log("connverted datatype ====> ",typeof strname);

// in the upper case i want to show that we can change string to number but in the theory but in the practical it display that data type change to the number but in the reality it is the NAN value means not a number

// let numstr = "33";
// console.log("data type string will be converted into in numnber ===> ",numstr);
// console.log("datatype of variable ===>",typeof numstr);

// let num = Number(numstr);
// console.log("after conver in number then value ====>",num);
// console.log("data type after convert in number ====>",typeof num);

//=========================================================================================================
/* so the as per it can convert only number if there is any sting then it will give the NAN (not a number )

"33" ====> 33
"33abc" ====> NAN
in boolean 1 => true , 0 => false
*/

// let isloggedin = "rusheel";
// console.log("logged in data  =>",isloggedin);
// console.log("logged in data type => ",typeof isloggedin);

// let booleanloggedin = Boolean(isloggedin);
// console.log("after change data of the logged in =>", booleanloggedin);
// console.log("after chnaged data of the logged in data type =>", typeof booleanloggedin);

// ==================================================================================================================================================================================================================================================================================================================================================================================================================================================================================================================================================================================================================================================================================================================

// let do some operation in this 

let value = 3;
let negvalue = -value;

console.log(value);
console.log(negvalue);

console.log(value + negvalue); // sum 0
console.log(typeof (value + negvalue)); // number 
console.log(value - negvalue);  // minus 6
console.log(value * negvalue);  // multi -9 
console.log(value ** negvalue); // square 0.0373
console.log(value / negvalue);  // devide -1 
console.log(negvalue % value);  // module -0

// lets do fun with strings 

let str1 = "hello";
let str2 = "world";

let str3 = str1 + " " + str2;
console.log(str3);

console.log("1" + 2);
console.log(1 + "2");
console.log("1" + 2 + 2);
console.log(1 + 2 + "2");

console.log( (3 + 4) * 5 % 3);