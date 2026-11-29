let arr = [1,2,3,4,5,6,7,8,9,10]

let odd = null;
let even = null; 
for (let i = 9; i >= 0; i--) {
    // if ((i <= 9) || (i = i - 2) ) {
    //     even = arr[i]
    // }
    // if((i=i-1) || (i >= 0)){
    //     odd = arr[i]
    // }
    if (i % 2 == 1) {
        even = arr[i]
        console.log(`even number: ${even} `)    
    }
    if (i%2 == 0) {
        odd = arr[i]
        console.log(`odd number: ${odd}`)   
     } 
     
    
// console.log(`odd number: ${odd} , even number: ${even}`) 
}
// 0 = odd , 1 = even
// if ((i <= 9) || (i = i - 2) ) {
//     even = arr[i]
// }
// if((i=i-1) || (i >= 0)){
//     odd = arr[i]
// } 