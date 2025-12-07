// // Task 1 Print Even Number 1 to 10
for (let i = 1; i < 11; i++) {
    if (i % 2 == 0) {
        console.log(i);
    }
}
// // Task 2 Table of Number Which is Given in prompt
let table = Number(prompt("Enter a Number to print the Table"));
for(let i = 1; i<11; i++) {
    console.log(`${table} * ${i} = ${table * i}`);
}
//Task 3  Sum of Two Numbers
let a = Number(prompt("Enter Number One"));
let b = Number(prompt("Enter Number Two"));
for(let i = 1; i<2; i++) {
    console.log(a + b)
}
// // Task 4 print numbers Ten to One
for(let i = 10; i>0; i--){
    console.log(i);
}
//Task 5 Printing Square of Number
let number = Number(prompt("Enter a Number to print its Sqaure"));
for (let i = 1; i<2; i++) {
    console.log( number ** 2);
}