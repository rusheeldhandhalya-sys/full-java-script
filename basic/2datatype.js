"use strict"; // treat all JS code as newer version

// alert( 3 + 3) // we are using nodejs, not browser

console.log(3 
    +
     3) // code readability should be high

console.log("Hitesh")

// js is dynamically typed language means it is not require that vlaue must carry their data type

// there are 2 types of the data types primitive and non premitive 
// there are 7 premitive and 4 non premitive datatypes

// premitive data type :  
/*
    1. String : text store 
    2. Number : for the number
    3. Boolean : true and false
    4. Undefine : when the variable defined but the value not assigned
    5. Null : intentionally empty value
    6. BigInt : very large Int 
    7. Symbol : uniqueue identifier 
*/

// non premitive data type
/*
    1. object
    2. array
    3. function
    4. typeof oparator
*/


/*
    premitive                      non premitive 

    store single value             can represent complex value
    immutable value                object can be modified 
    value copy behaviour           reference copy behaviour
    pass by value                  pass by reference 
    it used stack                  it used heap 
    
*/


let name = "hitesh"
let age = 18
let isLoggedIn = false
let state;

// all data type in the js 
// number => 2 to power 53
// bigint
// string => ""
// boolean => true/false
// null => standalone value
// undefined => 
// symbol => unique
// object


// through typeof we can data type of any variable
console.log(typeof undefined); // undefined
console.log(typeof null); // object

window.print("hello");
window.alert("hello");

/*
in the js computer used this area of computer to store the data 
    1. stack 
    2. heap

    stack : it is used for the small , fixed and functional calls ( premitives data )
    heap : it is used for the large , flexible and complex data like (object , arrays , functions)

    in the stack it copy the value data means it make new copy it is pass by value 
    bu in  the heap there is value pass by reference 

    passed by value makes new copy  it not change the orinal value 
    but in heap change is ooccur in the direct value it does not change in the copy value 
*/