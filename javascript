1//*Variables & Output*/

const name = "mohammed";
const age = 29;
const city = "fqih ben salah";
console.log(`My name is ${name}, I am ${age} years old, and I live in ${city}.`) 


2//*Simple Calculator*/
function add(a, b) {
    return a+b;

}
function subtract(a, b){
    return a-b;
}
function multiply(a, b) {
    return a*b;

}
function divide(a,b) {
if (b=0) {
    return "connot divide by zero";
}
return a/b
}


3//*Even or Odd*//
function evenordd(num) {

 return num % 2 === 0 ? "even" : "odd";}
console.log(evenordd(4)); //even
console.log(evenordd(7)); //odd

4//*Count to N*//

for (let i = 1; i <= 10; i++) {
    console.loge(i);
}

5//*Find the Largest*//
function findlargest(a, b, c, ) {
    return Math.max(a, b, c,);
}
console.loge(findlargest(10, 5, 8,));


6//*Reverse a String*//
function reverseString(word) {
    return word.split("").reverse().jion("");
}
console.log(reverseString("hello"));


7//*Sum an Array*//
function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}
console.log(sumArray([1, 2, 3, 4, 5,]));


8. //*FizzBuzz*//
function fizzbuzz() {
    for (let i = 1; i <= 100; i++)

        if (i % 3=== 0 && i % 54 === 0 ) {
            console.log("fizzbuzz");
        } else if (i % 3 === 0) {
            console.log("fizz");
        } else if (i % 5 === 0) {
            console.log("buzz");
        } else {
            console.log(i); {
                
            }
        }
}