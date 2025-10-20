// let num =parseFloat(prompt("enter any decimal number"))
// let roundNum=Math.round(num)
// console.log('this is my num:' ,num)
// console.log('this is my round num:' ,roundNum)



// let num1 =parseFloat(prompt("enter any decimal number"))
// let roundNum=Math.round(num1)
// let ceilNum=Math.ceil(num1)
// let floorNum=Math.floor(num1)

console.log('this is my num:' ,num1)
console.log('this is my round num:' ,roundNum)
console.log('this is my ceil num:' ,ceilNum)
console.log('this is my floor num:' ,floorNum)



let randomNum= Math.floor((Math.random()*15)) +1
// Math.Random

// let randomNum =Math.floor((Math.random() * 10)) + 1 ; 
// console.log(randomNum); //0-1

// Math.round

// let num = parseFloat(prompt('Enter any decimal number: '));
// let roundNum = Math.round(num);
// console.log('This is my given number: ' , num );
// console.log('This is my round number: ' , roundNum );
// + , parsInt , parsFloat , Number

// Math.ceil

// let num = parseFloat(prompt('Enter any decimal number: '));
// let roundNum = Math.ceil(num);
// console.log('This is my given number: ' , num );
// console.log('This is my round number: ' , roundNum );

// hamesha round up hoga no matter hamarai point value kuch bhi ho (7.0001 => 8)
// par jb value minus me hogi to ab value round down hogi (-12.098 => -12)

// Math.floor

// let num = parseFloat(prompt('Enter any decimal number: ')); 
// let roundNum = Math.round(num);
// let ceilNum = Math.ceil(num);
// let floorNum = Math.floor(num);
// console.log('This is my given number: ' , num );
// console.log('This is my round number: ' , roundNum );// -15
// console.log('This is my Ceil number: ' , ceilNum);// -14
// console.log('This is my Floor number: ' , floorNum ); // -15



// Converting strings to integers and decimals

let num1 = 2;
// let num2 = '5';
// let num3 = -7;
// let num4 = 9;

// console.log((num1 + num2 - num3) * num4);

let choice = parseFloat(prompt('Enter any number'));
console.log(choice);

// + 
// Number() => decimal value correctly covertable strring-decimal to number
// parseInt = '67' => 67 , '67.89'=> 67
// parseFloat = '67.89' => 67.89



//round me hmaesha braha deta (15.56==16) or isi tarah minus me bhii
//ceil me positive me braha de ga (15.56==16) or issi tarh minus me ye point ignore kr de ga(15.56==15) 
//floor me positive me point ka bad wala ignore krta ha(15.56==15) or minus me barha de ga (15.56==16)
