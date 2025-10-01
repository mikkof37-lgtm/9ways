// 1. es5 normal function
function print1(str){
  console.log(str);
}
print1("I love JavaScript!!!");


// 2. es6 arrow function
const print2 = (str) => {
  console.log(str);
}
print2("I love JavaScript!!!");


// 3. function expression
var print3 = function(str){
  console.log(str);
}
print3("I love JavaScript!!!");


// 4. 
(function(str){
  console.log(str);
})("I love JavaScript!!!");


// 5. object(w/ method)
var obj = {
  print: function(str){
    console.log(str);
  }
};
obj.print("I love JavaScript!!!");


// 6. object and class
class Printer {
  print(str){
    console.log(str);
  }
}
let p = new Printer();
p.print("I love JavaScript!!!");


// 7. prototype way
function OldPrinter(){}
OldPrinter.prototype.print = function(str){
  console.log(str);
}
let old = new OldPrinter();
old.print("I love JavaScript!!!");


// 8. using bind
function say(str){
  console.log(str);
}
let print8 = say.bind(null);
print8("I love JavaScript!!!");


// 9. using setTimeout
setTimeout(() => {
  console.log("I love JavaScript!!!");
}, 500);