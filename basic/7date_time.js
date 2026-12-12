// Date() = > object 

let today = new Date();
console.log(typeof today);
console.log(today); // 2026-12-08T16:14:54.301Z

// this date formate is not ready to read we can change that into diff methods

console.log(today.toDateString()); // Tue Dec 08 2026
console.log(today.toString()); // Tue Dec 08 2026 21:47:42 GMT+0530 (India Standard Time)
console.log(today.toISOString()); // 2026-12-08T16:17:42.659Z
console.log(today.toLocaleString()); // 8/12/2026, 9:48:34 pm
console.log(today.toUTCString()); // Tue, 08 Dec 2026 16:20:19 GMT
console.log(today.toJSON()); // 2026-12-08T16:21:18.835Z
// there are more methods to convert date into diff methods

console.log(today.getDate()); // 8 



// to create a new date 
const createdDate = new Date(2026 , 0 ,26 , 5 ,20,40 ); //26/1/2026, 5:20:40 am => (year , month , date , hour , minute , second )
// let createdDate = new Date("01-14-2026");
// let createdDate = new Date("2026-01-14");
console.log(createdDate.toLocaleString()); // Mon Jan 26 2026 , we can create a new date 
console.log(createdDate.getTime()); // 1769385040000

//================== time stamp =================================

let mytimestamp = Date.now();
console.log(typeof mytimestamp); // number 
console.log(mytimestamp); //  1796751826802
