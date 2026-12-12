// ========================================================================================================
// JAVASCRIPT ARRAYS - BASICS & CONCEPTS
// ========================================================================================================

// array are the mutable non premitive data types and it can contain mix data types.
// array is pass by reference .
// array is zero indexed

// --- Array Declaration ---
// let arr = new Array(5, 10, 15, 20, 25); // array constructor
// console.log(arr); // Output: [ 5, 10, 15, 20, 25 ]

// let fruits = ["apple", "banana", "mango"]; // most common methods ti build this
// let emptyslot = new Array(5); // it display 5 emtpy slot not value
// console.log(emptyslot); // Output: [ <5 empty items> ]

// console.log(fruits); // Output: [ 'apple', 'banana', 'mango' ]
// console.log(fruits.length); // Output: 3

// --- Pass by Reference Example ---
// let arr1 = [1, 2, 3, 4, 5];
// let arr2 = arr1;

// console.log(arr1); // Output: [ 1, 2, 3, 4, 5 ]
// console.log(arr2); // Output: [ 1, 2, 3, 4, 5 ]

// arr2.push(6);
// console.log(arr1); // Output: [ 1, 2, 3, 4, 5, 6 ]
// console.log(arr2); // Output: [ 1, 2, 3, 4, 5, 6 ]


// ========================================================================================================
// ================= STARTING ARRAY METHODS ===============================================================
// ========================================================================================================


// ========================================================================================================
// 1. MUTATING METHODS (Change the Original Array)
// ========================================================================================================

/* 
    push       => add element at last 
    pop        => remove element at last 
    unshift    => add element at front
    shift      => remove element at front
    splice     => add , remove , replace at the middle 
    reverse    => reverse array
    sort       => sort array 
    fill       => fill the array with the same value 
    copyWithin => copy the some part of the array 
*/

// --- 1.1 push() & pop() ---
// let chatmsg = ['hi', 'how are you?'];

// let totalmsg = chatmsg.push('hi i am fine ');
// console.log(chatmsg); // Output: [ 'hi', 'how are you?', 'hi i am fine ' ]
// console.log(totalmsg); // Output: 3

// let deletedmsg = chatmsg.pop();
// console.log(deletedmsg); // Output: hi i am fine 
// console.log(chatmsg); // Output: [ 'hi', 'how are you?' ]

// --- 1.2 shift() & unshift() ---
// let notification = ['order shipped', 'payment recevied'];

// notification.unshift('otp : 765412 ');
// console.log(notification); // Output: [ 'otp : 765412 ', 'order shipped', 'payment recevied' ]

// let currentticket = notification.shift();
// console.log(notification); // Output: [ 'order shipped', 'payment recevied' ]
// console.log(currentticket); // Output: otp : 765412 

// --- 1.3 splice() ---
// Note: splice ( start index number , number of element want delete , element you want to add )
// let playlist = ["Song A", "Song B", "Song C", "Song D"];

// // Case 1: Delete karvu ("Song B" index 1 par che, 1 item kadho)
// let removed = playlist.splice(1, 1);
// console.log(removed);  // Output: ["Song B"]
// console.log(playlist); // Output: ["Song A", "Song C", "Song D"]

// // Case 2: Vachche Insert karvu (Index 1 par "New Song" mukvu, 0 delete)
// playlist.splice(1, 0, "New Song");
// console.log(playlist); // Output: ["Song A", "New Song", "Song C", "Song D"]

// // Case 3: Replace karvu ("Song C" index 2 par che, ene kadhi "Remix Song" mukvu)
// playlist.splice(2, 1, "Remix Song");
// console.log(playlist); // Output: ["Song A", "New Song", "Remix Song", "Song D"]

// playlist.splice(2, 0, "song g");
// console.log(playlist); // Output: ["Song A", "New Song", "song g", "Remix Song", "Song D"]

// --- 1.4 sort() & reverse() ---
// // 1. sort() - Product Prices sorting
// let prices = [1200, 99, 450, 2500];

// // Khotu (Default string sort): [1200, 2500, 450, 99] ("1" pehla aave etle)
// // Sachu (Numeric Ascending - Low to High):
// prices.sort((a, b) => a - b);
// console.log(prices); // Output: [99, 450, 1200, 2500]

// // Descending (High to Low):
// prices.sort((a, b) => b - a);
// console.log(prices); // Output: [2500, 1200, 450, 99]

// // Objects array sort (Rating mujab)
// let items = [
//   { name: "Mouse", rating: 4.2 },
//   { name: "Keyboard", rating: 4.8 }
// ];
// items.sort((a, b) => b.rating - a.rating); // Keyboard (4.8) pehla aavshe
// // console.log(items); // Output: [ { name: 'Keyboard', rating: 4.8 }, { name: 'Mouse', rating: 4.2 } ]

// // 2. reverse() - Oldest-to-Newest logs ne Latest-First batavva
// let logs = ["10:00 AM Login", "10:05 AM View Page", "10:10 AM Logout"];
// logs.reverse();
// console.log(logs); // Output: ["10:10 AM Logout", "10:05 AM View Page", "10:00 AM Login"]

// --- 1.5 fill() & copyWithin() ---
// // 1. fill() - Game ma 5 player slots ni initial score 0 set karvi
// let scores = new Array(5).fill(0);
// console.log(scores); // Output: [0, 0, 0, 0, 0]

// // Index 1 thi 3 sudhi (1 ane 2) value 100 karvi
// scores.fill(100, 1, 3);
// console.log(scores); // Output: [0, 100, 100, 0, 0]

// // 2. copyWithin() - Index 0 par, index 3 thi end sudhi no data copy karvo
// let codes = ["A", "B", "C", "X", "Y"];
// codes.copyWithin(0, 3);
// console.log(codes); // Output: ["X", "Y", "C", "X", "Y"]


// ========================================================================================================
// 2. ITERATION & TRANSFORMATION (Return New Arrays or Values)
// ========================================================================================================

/* 
    map         => array mathi darek data laine ena par process kare 
    filter      => data filter karine ape
    reduce      => badha element ne ek value ma convert kari ne single value ma batave 
    reduceRight => reduce jevu j pan ema right to left chale 
    forEach     => loop chalavva (kai return na kare)
    flat        => nested arrays ne single level ma lave
    flatMap     => map() + 1-level flat() ek sathe kare
*/

// --- 2.1 map() ---
// let data = [
//     {id: 101 , name: 'rusheel' , job: 'software engineer'},
//     {id: 102 , name: 'ram' , job: 'god'},
//     {id: 103 , name: 'keshav' , job: 'solve problems'}
// ];

// data.map((user) => {
//     console.log(`my name is ${user.name} and my job profession is ${user.job} by the this is my id ${user.id}`);
// });
// // Output:
// // my name is rusheel and my job profession is software engineer by the this is my id 101
// // my name is ram and my job profession is god by the this is my id 102
// // my name is keshav and my job profession is solve problems by the this is my id 103

// let arr = [1, 2, 3, 4, 5, 6];
// arr.map((num) => {
//     console.log(num * num);
// });
// // Output: 1, 4, 9, 16, 25, 36 (each on new line)

// const apiUsers = [
//   { id: 101, firstName: "Meet", lastName: "Patel", salary: 40000 },
//   { id: 102, firstName: "Riya", lastName: "Shah", salary: 55000 }
// ];

// // Full name ane 10% bonus sathe navo array banavvo
// const formattedUsers = apiUsers.map((user) => {
//   return {
//     id: user.id,
//     fullName: `${user.firstName} ${user.lastName}`,
//     newSalary: user.salary * 1.10
//   };
// });

// console.log(formattedUsers);
// // Output:
// // [
// //   { id: 101, fullName: "Meet Patel", newSalary: 44000 },
// //   { id: 102, fullName: "Riya Shah", newSalary: 60500 }
// // ]
// console.log(apiUsers); // Output: Original array unchanged

// --- 2.2 filter() ---
// let data = [
//     {name: "rusheel", salary: 40000, age: 20},
//     {name: "ram", salary: 45000, age: 24},
//     {name: "shyam", salary: 60000, age: 32}
// ]

// console.log(data.filter((user) => user.salary > 40000));
// // Output: [ { name: 'ram', salary: 45000, age: 24 }, { name: 'shyam', salary: 60000, age: 32 } ]

// console.log(data.filter((user) => user.salary > 40000 && user.age < 25));
// // Output: [ { name: 'ram', salary: 45000, age: 24 } ]

// console.log(data.filter((user) => user.age < 20));
// // Output: []

// --- 2.3 reduce() & reduceRight() ---
// Syntax: reduce(callback, initial value);

// // Example A: Cart Total
// const cart = [
//     {product: 'laptop' ,price: 50000, qty: 2},
//     {product: 'tv' ,price: 15000, qty: 3},
//     {product: 'mobile' ,price: 25000, qty: 1},
// ]

// let total = cart.reduce((total, item) => {
//     return total + (item.price * item.qty);
// }, 0);
// console.log(total); // Output: 170000

// // Example B: reduceRight() (Operations reverse order ma apply karva)
// const steps = ["Add Tax", "Apply Discount", "Base Price"];
// const executionOrder = steps.reduceRight((acc, step) => `${acc} -> ${step}`);
// console.log(executionOrder); // Output: "Base Price -> Apply Discount -> Add Tax"

// // Example C: Counting Frequency (Method 1 - Short syntax)
// const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];

// const fruitCount = fruits.reduce((acc, fruit) => {
//   // If the fruit exists in the object, add 1; otherwise, start it at 1
//   acc[fruit] = (acc[fruit] || 0) + 1;
//   return acc;
// }, {}); // {} is the initialValue (an empty object)

// console.log(fruitCount); 
// // Output: { apple: 3, banana: 2, orange: 1 }

// // Example D: Grouping Objects by Property
// const students = [
//   { name: 'Meet', grade: 'A' },
//   { name: 'Riya', grade: 'B' },
//   { name: 'Raj', grade: 'A' }
// ];

// const groupedByGrade = students.reduce((acc, student) => {
//   const key = student.grade;
//   // Jo group na hoy to khali array [] banavo
//   acc[key] = acc[key] || [];
//   // E array ma student nu naam push karo
//   acc[key].push(student.name);
//   return acc;
// }, {});

// console.log(groupedByGrade);
// // Output: { A: ['Meet', 'Raj'], B: ['Riya'] }

// // Example E: Multiplication of all elements
// let num = [10, 20, 30, 40];

// let ans = num.reduce((acc, number) => {
//     return acc * number ;
// }, 1);
// console.log(ans); // Output: 240000

// // Example F: Finding Max Value
// let num1 = [10, 20, 30, 40, 50, 60, 70, 80, 90];
// let max = -Infinity;
// let maxval = num1.reduce((max, number) => {
//     // if(number > max){
//     //     max = number
//     // }
//     // return max;
//     (number > max) ? number : max; // Note: Aa line value return/assign nathi karti, etle output -Infinity aavshe (sachu: return number > max ? number : max;)
//     return max;
// }, max);
// console.log(maxval); // Output: -Infinity (Jo 'return (number > max) ? number : max;' lakho toh 90 aavshe)

// // Example G: Filter + Map combined using reduce()
// const users = [
//   { name: 'Rohan', age: 25, isActive: true },
//   { name: 'Priya', age: 30, isActive: false },
//   { name: 'Amit', age: 22, isActive: true },
//   { name: 'Neha', age: 28, isActive: true }
// ];

// let list = users.reduce((acc, user) => {
//     if(user.isActive === true){
//         acc.push(user.name);
//     }
//     return acc;
// }, [])
// console.log(list); // Output: [ 'Rohan', 'Amit', 'Neha' ]

// // Example H: Category-wise Expense Total
// const orders = [
//   { category: 'Electronics', amount: 15000 },
//   { category: 'Clothing', amount: 2000 },
//   { category: 'Electronics', amount: 5000 },
//   { category: 'Books', amount: 800 },
//   { category: 'Clothing', amount: 1500 }
// ];

// let expense = orders.reduce((acc, order) => {
//     const cat = order.category;
//     if(acc[cat]){
//         acc[cat] = acc[cat] + order.amount;
//     }else{
//         acc[cat] = order.amount;
//     }
//     return acc;
// }, {});
// console.log(expense); // Output: { Electronics: 20000, Clothing: 3500, Books: 800 }

// // Example I: Counting Frequency (Method 2 - if/else syntax)
// const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
// let fruitlist = fruits.reduce((acc, fruit) => {
//     const frui = fruit;
//     if(acc[frui]){
//         acc[frui] = acc[frui] + 1;
//     } else {
//         acc[frui] = 1
//     }
//     return acc;
// }, {});
// console.log(fruitlist); // Output: { apple: 3, banana: 2, orange: 1 }

// // Example J: Counting Votes
// const votes = ['Yes', 'No', 'Yes', 'Yes', 'No'];
// let numvote = votes.reduce((acc, vote) => {
//     const vot = vote;
//     if(acc[vot]){
//         acc[vot] = acc[vot] + 1;
//     }else{
//         acc[vot] = 1
//     }
//     return acc;
// }, {});
// console.log(numvote); // Output: { Yes: 3, No: 2 }

// // Example K: Word Length Mapping
// const words = ['cat', 'elephant', 'dog', 'tiger', 'lion'];
// let wordlen = words.reduce((acc, word) => {
//     // let wordd = word;
//     acc[word] = word.length;
//     return acc;
// }, {});
// console.log(wordlen); // Output: { cat: 3, elephant: 8, dog: 3, tiger: 5, lion: 4 }

// // Example L: Flattening Nested Array with reduce()
// const nested = [[1, 2], [3, 4], [5, 6]];
// let arr = nested.reduce((acc, nestedarr) => {
//     let nestarr = nestedarr;
//     acc = nestarr.push(); // Note: push() ma kai pass nathi karyu etle length (2) return thashe (sachu: acc.push(...nestarr); return acc;)
//     return acc;
// }, [])
// console.log(arr); // Output: 2 (Jo 'acc.push(...nestarr);' lakho toh [1, 2, 3, 4, 5, 6] aavshe)

// // Example M: Merging Nested Arrays from Objects using Spread + reduce()
// const students = [
//   { name: 'Meet', hobbies: ['Cricket', 'Reading'] },
//   { name: 'Riya', hobbies: ['Music', 'Dance'] },
//   { name: 'Raj', hobbies: ['Gaming'] }
// ];

// let hobby = students.reduce((acc, student) => {
//     acc.push(...student.hobbies); // 1. acc par push karyu, 2. acc = hatavyu, 3. ... lagavyu
//     return acc;
// }, []);
// console.log(hobby); // Output: [ 'Cricket', 'Reading', 'Music', 'Dance', 'Gaming' ]

// --- 2.4 forEach() ---
// const emailsToSend = ["user1@gmail.com", "user2@gmail.com", "user3@gmail.com"];

// // Darek email par notification moklvu (navo array nathi joito, khali action karvi che)
// emailsToSend.forEach((email, index) => {
//   console.log(`Sending welcome email #${index } to ${email}`);
// });
// // Output:
// // Sending welcome email #0 to user1@gmail.com
// // Sending welcome email #1 to user2@gmail.com
// // Sending welcome email #2 to user3@gmail.com

// --- 2.5 flat() & flatMap() ---
// // 1. flat() - Multi-level nested array ne clean karvo
// const nestedCategories = ["Electronics", ["Mobiles", "Laptops"], ["Men", ["Shirts", "Jeans"]]];
// console.log(nestedCategories.flat(2)); 
// // Output: ["Electronics", "Mobiles", "Laptops", "Men", "Shirts", "Jeans"]

// // 2. flatMap() - Darek blog post na tags bhega kari ek single list banavvi
// const posts = [
//   { title: "JS Guide", tags: ["javascript", "coding"] },
//   { title: "React Tips", tags: ["react", "frontend"] }
// ];

// // Jo khali .map() vapriye toh [["javascript", "coding"], ["react", "frontend"]] male
// // flatMap() sidho ek j array aape che:
// const allTags = posts.flatMap((post) => post.tags);
// console.log(allTags); // Output: ["javascript", "coding", "react", "frontend"]


// ========================================================================================================
// 3. SEARCHING & CHECKING
// ========================================================================================================

// --- 3.1 find() & findIndex() ---
// // find() - Unique ID 2 walo user shodhvo
// const users = [
//   { id: 1, name: "Aarav", role: "user" },
//   { id: 2, name: "Priya", role: "admin" },
//   { id: 3, name: "Kabir", role: "admin" }
// ];

// // console.log(users.find((user) => user.id === 2)); // Output: { id: 2, name: 'Priya', role: 'admin' }
// console.log(users.find((user) => user.role === 'admin')); // Output: { id: 2, name: 'Priya', role: 'admin' }
// console.log(users.findIndex((user) => user.name === 'Kabir')); // Output: 2

// --- 3.2 includes() ---
// const allowedExtensions = ["jpg", "png", "webp"];
// const uploadedFileExt = "png";

// // Upload validation
// if (allowedExtensions.includes(uploadedFileExt)) {
//   console.log("Valid image! Upload allowed."); // Output: Valid image! Upload allowed. (Aa run thashe)
// } else {
//   console.log("Invalid file format.");
// }

// // Role check
// const userPermissions = ["read", "comment"];
// const canDelete = userPermissions.includes("delete"); // Output: false

// --- 3.3 indexOf() & lastIndexOf() ---
// // indexOf() ama je item search karo ena pelo je element no index ape
// // lastIndexOf(value) ama last valo index ape 

// const loginHistory = ["Home", "Products", "Cart", "Products", "Checkout"];

// // 1. Paheli vaar "Products" page kyare kholyu?
// console.log(loginHistory.indexOf("Products"));     // Output: 1

// // 2. Chhelli vaar "Products" page kyare kholyu?
// console.log(loginHistory.lastIndexOf("Products")); // Output: 3

// // 3. Koi page visit j nathi karyu toh -1
// console.log(loginHistory.indexOf("Settings"));     // Output: -1

// --- 3.4 some() & every() ---
// // some(callback): Koi ek pan element condition pass kare toh true. (Like OR || operator).
// // every(callback): Array na badha j (100%) elements mate condition true thay toh j result true aape. Ek pan fail thay toh false. (Like AND && operator).

// const cartItems = [
//   { name: "T-Shirt", price: 800, inStock: true },
//   { name: "Jeans", price: 2000, inStock: false },
//   { name: "Cap", price: 300, inStock: true }
// ];

// // 1. some() - Checkout pehla check karvu ke koi ek pan item out-of-stock che?
// const hasOutOfStockItem = cartItems.some((item) => item.inStock === false);
// console.log(hasOutOfStockItem); // Output: true (Jeans out of stock che etle checkout block karvo)

// // 2. every() - Free delivery mate badha items 500 thi upar na che?
// const allAbove500 = cartItems.every((item) => item.price > 500);
// console.log(allAbove500); // Output: false (Cap 300 ni che etle)

// // Form validation example with every()
// const formFields = [
//   { field: "email", isValid: true },
//   { field: "password", isValid: true }
// ];
// const isFormReady = formFields.every((f) => f.isValid); // Output: true


// ========================================================================================================
// 4. EXTRACTING, MERGING & CONVERTING
// ========================================================================================================

// --- 4.1 slice() ---
// /* 
// slice(start, end) (Array no Tukdo Copy Karvo)
// Shu kare: start index thi lai ne end index pahela sudhi (end include nathi thato) na elements copy kari navo array banave che.

// Negative Index: -1 matlab last element, -2 matlab last thi bijo.

// Difference with splice(): splice() original array ne kapi nakhe che (mutating), jyare slice() khali copy banave che (non-mutating).
// */

// const allPosts = ["Post 1", "Post 2", "Post 3", "Post 4", "Post 5", "Post 6"];

// // 1. Pagination: Page 1 mate pahela 3 posts (Index 0, 1, 2)
// const page1Posts = allPosts.slice(0, 3);
// console.log(page1Posts); // Output: ["Post 1", "Post 2", "Post 3"]

// // 2. Chhella 2 posts (Negative indexing)
// const latestTwo = allPosts.slice(-2);
// console.log(latestTwo);  // Output: ["Post 5", "Post 6"]

// console.log(allPosts);   // Output: Original array ekdam safe che!

// --- 4.2 concat() ---
// /* 
// concat() (Be ke Vadhare Arrays Bhega Karva)
// Shu kare: Multiple arrays athva values ne jodi ne ek navo array return kare che.

// Modern Alternative: Aajkal [...arr1, ...arr2] (Spread operator) vadhare vapray che, pan concat() pan equally valid ane readable che.
// */

// const currentFeed = ["Video 1", "Video 2"];
// const nextApiBatch = ["Video 3", "Video 4"];

// // Banne feed merge karva
// const updatedFeed = currentFeed.concat(nextApiBatch);
// console.log(updatedFeed); // Output: ["Video 1", "Video 2", "Video 3", "Video 4"]

// // Spread operator equivalent:
// // const updatedFeed = [...currentFeed, ...nextApiBatch];

// --- 4.3 join() & toString() ---
// /*
// join() ane toString() (Array ne String ma Fervvo)
// join(separator): Array na badha elements ne bhega kari ek String banave che. Tame vachche shu mukvu (", ", "-", " | ", ke "") te nakki kari shako.

// toString(): Default ma comma , thi jodi string banave che (join(",") jevu j kaam kare, custom separator na aapi shakay).
// */

// // 1. UI ma Skills / Tags batavva
// const skills = ["JavaScript", "React", "Node.js"];
// console.log(skills.join(" • ")); // Output: "JavaScript • React • Node.js"

// // 2. Blog title mathi SEO-friendly URL slug banavvo
// const titleWords = ["learn", "javascript", "array", "methods"];
// const urlSlug = titleWords.join("-");
// console.log(urlSlug); // Output: "learn-javascript-array-methods"

// // 3. toString()
// console.log(skills.toString()); // Output: "JavaScript,React,Node.js"

// --- 4.4 at() ---
// /*
// at(index) (Positive ane Negative Indexing thi Value Levi)
// Shu kare: Specific index par raheli value aape che.

// Special Power: Traditional arr[arr.length - 1] lakhva ni jagya par tame sidhu arr.at(-1) lakhi shako cho!
// */

// const dailyPrices = [120, 125, 118, 132, 140];

// // Pahelo bhav (Index 0)
// console.log(dailyPrices.at(0));  // Output: 120

// // Chhello / Latest bhav (Last element)
// console.log(dailyPrices.at(-1)); // Output: 140

// // Second-last bhav
// console.log(dailyPrices.at(-2)); // Output: 132

// --- 4.5 toSpliced() (Safe / Non-Mutating splice) ---
// const todos = ["Buy Milk", "Code JS", "Gym"];
// const updatedTodos = todos.toSpliced(1, 1);
// console.log(updatedTodos); // Output: ["Buy Milk", "Gym"]
// console.log(todos);        // Output: ["Buy Milk", "Code JS", "Gym"] (Original safe!)


// ========================================================================================================
// 5. STATIC & ITERATOR HELPER METHODS
// ========================================================================================================

// --- 5.1 Array.isArray() ---
// Array.isArray(value) => used to check the value is array or not 

// const arr = [1, 2, 3, 4, 5, 6, 7];
// let ans = Array.isArray(arr);
// console.log(ans); // Output: true

// --- 5.2 Array.from() & Array.of() ---
// // Array.from() => Set ke String mathi asli array banavva / duplicates kadhva
// const duplicateNums = [1, 2, 2, 3, 4, 4, 5];
// const uniqueNums = Array.from(new Set(duplicateNums));
// console.log(uniqueNums); // Output: [ 1, 2, 3, 4, 5 ]

// // Array.of() => Arguments mathi predictable array banavva
// console.log(Array.of(5)); // Output: [ 5 ]

// --- 5.3 entries(), keys(), & values() ---
// const winners = ["Meet", "Riya", "Aarav"];
// for (const [index, name] of winners.entries()) {
//   console.log(`Rank #${index + 1}: ${name}`);
// }
// // Output:
// // Rank #1: Meet
// // Rank #2: Riya
// // Rank #3: Aarav