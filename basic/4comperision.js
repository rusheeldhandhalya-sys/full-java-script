// console.log(2>1);
// console.log(2>=1);
// console.log(2<1);
// console.log(2<=1);
// console.log(2=="2");
// console.log(2 != 1);

// when you compare number and string then it convert the string to number
console.log("2" > 1); // true
console.log("02" > 1); // true

// in this it converts the null into number and then after 

console.log(Number(null)); // and this answer is 0 

console.log(null > 0); // in this case 0 > 0 so false
console.log(null == 0); // in this 0 == 0 but this is loosely couple so this answer is also answer is false 
console.log(null >= 0); // in this case 0 >= 0 this is true 
console.log(null <= 0); // in this case 0 <=  0 so the answer is true 
// and == and <= ,>=  are not follow same conversation rule 


// like wise null we convert this undefined also but it gives answer NAN (not a number )

console.log(Number(undefined));
console.log(undefined > 0); // now NAN is number so we compare with 0 then answer is 0
console.log(undefined == 0); // now NAN is number so we compare with 0 then answer is 0
console.log(undefined >= 0); // now NAN is number so we compare with 0 then answer is 0

// === if you check with this means it check with the data type and value