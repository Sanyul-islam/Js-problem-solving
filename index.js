// let arr = [10,21, 32, 43, 54, 65,76,88,98]
// let i = 0;
// console.log(arr)
// for(i;i<=arr.length;i++){
// console.log(i)
// }

// let a = 5;
// let b = 10;
//  a=b;
//  b=b-a;
//  console.log(a,b) 

// var a = 5 ;
// let b =6
// console.log(a,b)
// function num (){
//     a = 10
//     b = 14
//     console.log(a,b)
// }
// //  a = 10;
// num()

// let a = 10 ; 
// let b = 9 ;
// let c = 11;
// let result = "";
// if (a>=b && a>=c){
//     result = "a is bigger number"
//     console.log(result)
// } else if (b>=c && b>=a) {
//     result = "b is bigger number"
//     console.log(result)
// } else if (c>=b && c>=a) {
//     result = "c is bigger number"
//     console.log(result);
// }
let subjectNumber = {
    bangla: 82,
    english: 75,
    math: 75,
    Bangladesh_and_Global_Studies:78,
}


let grade = "D"
let result = "";

switch (grade) {
    case "D":
        result = "your grade is D"
        break;
    case "B":
        result = "your grade is B"
        break;
    case "A":
        result = "your grade is A"
        break;

    default:
        result ="Input not found"
        break;
}

console.log(result)