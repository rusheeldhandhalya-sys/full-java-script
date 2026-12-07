//  string is an immutable primitive sequence of UTF-16 characters used to represent text

let name = 'rusheel';
let surname = 'dhandhalya';

// one more way to declare string
const gameName = new String('GTA - 6');
console.log(gameName); // it will display the string into the key value form // object

console.log(surname + " " + name)// this is the basic methode to print and concat string 

// now this string interpollation is used for add many line and other line in the string and print 

console.log(`hello my name is ${name} and my surname is ${surname}`); // this to add new things inn line 

let str3 =  name.concat(surname);
console.log(str3); // this is another methode to concate

//========================================================================================================================================
// we can devide this string into each character 

let str = 'rusheel';
console.log(str[1]); // now it will print the  "u" only 
str[0] = "R";
console.log(str); // it still print rusheel not Rusheel because it is immutable
//========================================================================================================================================

let str1 = "rusheel dhandhalya    ";

// character access 
console.log(str1.length);// to check the length of string 
console.log(str1[0]); // to check specific letter on the special position 
console.log(str1.at(-1)); // to check letter from the backward 
console.log(str1.charAt(2)); // to check letter on the specific position

//common string methods 
console.log(str1.toUpperCase());
console.log(str1.toLowerCase());
console.log(str1.trim());

//searching and include content 
console.log(str1.includes("she")); // it gives true or false
console.log(str1.startsWith("ru"));
console.log(str1.endsWith("ya   "));
console.log(str1.indexOf("e"));

// .slice(start, end)

console.log(str1.slice(0,4)); // rush
console.log(str1.slice(-8)); // alya
console.log(str1.slice(0,8,2));// rusheel
console.log(str1.substring(0,8)); //rusheel

//replace and replace all
console.log(str1.replace("e","E")); // it will replace only one letter  => rushEel dhandhalya  
console.log(str1.replaceAll("e","E")); // rushEEl dhandhalya

//split -> it convert string to array => string.split(separator, limit)
console.log(str1.split(""));
/* [
  'r', 'u', 's', 'h', 'e',
  'e', 'l', ' ', 'd', 'h',
  'a', 'n', 'd', 'h', 'a',
  'l', 'y', 'a', ' ', ' ',
  ' ', ' '
] */
console.log(str1.split(" "));  // [ 'rusheel', 'dhandhalya', '', '', '', '' ]
console.log(str1.split("",5)); // [ 'r', 'u', 's', 'h', 'e' ]

const data = "one, two; three four";
const items = data.split(/[,;\s]+/);
// Output: ["one", "two", "three", "four"]

// repeat => str.repeat(number) / padstart => str.padStart(number,"character")

console.log("ha".repeat(4)); // hahahaha
console.log("5".padStart(5,"a")); // aaaa5
console.log("5".padEnd(5,"ab")) // 5abab

//looping a sturucture 

for(let char of str1){
    console.log(char);
}