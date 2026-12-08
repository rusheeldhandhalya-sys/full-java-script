let number = 100;
console.log(number); // 100
// now in this js  auto decide that it will be number but if you want to define that there should be one number then you have to write that 
// ===>   let variable = new Number () ;
// ex 

let balance = new Number(number);
console.log(balance); // op : [Number : 100]

// now we can chage the datatype using the .toString() 

let strbalance =  balance.toString().length;
console.log(strbalance); // now we converted that into string and after converted we can use the property of the string

//========================================================================================================================================

let othernumber = 123.49
// it will print how many number of value will display
console.log(othernumber.toPrecision(2));//1.2e+2 
console.log(othernumber.toPrecision(3));//123
console.log(othernumber.toPrecision(5));//123.49
console.log(othernumber.toPrecision(7));//123.4900

// it will print how much number should display after . point 
console.log(othernumber.toFixed(1));//123.5
console.log(othernumber.toFixed(2));//123.49
console.log(othernumber.toFixed(4));//123.4900
console.log(othernumber.toFixed(7));//123.4900000

// now we display number like in this form 10,000
let number1 = 1000000;
console.log(number1.toLocaleString('en-US')); // to print value in US type
console.log(number1.toLocaleString('en-IN')); // to print value in indian type


//============================================================== Math ===================================================================

console.log(Math);// Object [Math] {}
// this return object because it is the object of multiple math methods like sqaure , pie , sin , cos , max ,min , pow , random , round ,sign sqrt with .max type we can use that methods 
// for the more methods type clg.(Math); in browser console

console.log(Math.abs(-4)); // 4 , it removes the -from the value 

// to make round value ceil, flloor , round methods are used 
console.log(Math.ceil(4.6)); // 5 , it write the top value of the number 4.7 => 5 ,7.2 => 8
console.log(Math.floor(4.2));//4 , it write the lower value of hte num ber 4.7 => 4 , 7.2 => 7
console.log(Math.round(4.2));//4 , if the after point value is less than 0.5 then write the lower value 
console.log(Math.round(4.5));//5 , if equal to 0.5 then write the higher value 
console.log(Math.round(4.8));//5 , if greater than 0.8 then write higher value 

console.log(Math.sqrt(25)); //5
console.log(Math.pow(2,3)); //8
console.log(Math.max(5,10,15,20,25)); //25
console.log(Math.min(5,10,15,20,25)); // 5

// random generate a random value between 0 to 1
console.log(Math.random); // [Function: random]
console.log(Math.random().toPrecision(3)); //0.14265648456344926

// to create a random value between a speacial 2 number 
let max = 20;
let min = 10;
console.log(Math.floor((Math.random() * (max - min + 1)) + min));