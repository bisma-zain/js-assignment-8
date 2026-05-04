function greet() {
    console.log("hello");
    
    
}
greet();


// passing them data

function greeting(name) {
    console.log("hello " + name);
    
    
}
greeting("bisma")
greeting("zain")




// return


function multiply(a , b) {
    return a * b;

    
}
result = multiply(3 , 5)

console.log(result);


// global variable

let name = "Bisma";

function showName() {
  console.log(name);
}

showName();


// local variable


function test() {
  let age = 20;
  console.log(age);
}

test();
//  console.log(age);

