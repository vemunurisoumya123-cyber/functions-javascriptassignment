//SECTION 1
//Question 1
function Rectanglearea(length,breadth)
 {
    return length*breadth
 }
 console.log(Rectanglearea(20,10))//200

 //Question 2
 function profitcheck(revenue,expenses)
 {
    return revenue>expenses
 }
 console.log(profitcheck(3000,1000))//true

 //Question 3
 function checkcharacter(ch)
 {
    if(ch>="A"&& ch<="Z")
    {
 console.log("Capital Letter")
 }
 else if(ch>="a" && ch<="z")
 {
console.log("Small letter")
 }
 else{
    console.log("not a letter")
}
 }
 checkcharacter("A")//Capital Letter
 checkcharacter("b")//Small letter
 checkcharacter("5")//not a letter

 //Question 4
 function check(value)
 {
 if (typeof value == "number") 
    {
        console.log("Number");
    }
     else 
    {
        console.log("String");
    }
}
check(25); //Number
check("Hello");//String

//Question 5
function checkPrime(n)
{
    let count=0;
    for (let i=1;i<=n;i++)
    {
        if (n % i == 0) 
        {
            count++;
        }
    }
    if (count == 2) 
        {
        console.log("Prime");
        } 
    else
         {
        console.log("Not Prime");
         }
}
checkPrime(7);//Prime

//Question 6
function typeFinder(value) 
{
    return typeof value;
}
console.log(typeFinder(25));     //number
console.log(typeFinder("Hello"));//string
console.log(typeFinder(true));   //boolean

//Question 7
function triangleArea(base, height) 
{    
    return (base * height) / 2
}
console.log(triangleArea(10, 5));//25

//Question 8
function greater(a, b) 
{
    if (a > b) {
        console.log(a + " is greater");
    } else if (b > a) {
        console.log(b + " is greater");
    } else {
        console.log("Both are equal");
    }
}
greater(6, 6);//Both are equal

//Question 9
function myFunction()
{
    console.log("Soumya");
}
myFunction();

//Question 10
const greetUser = (name = "Guest") => {
    return "Hello, " + name + "!";
};
console.log(greetUser("Sindhura"));//"Hello,Sindhura!"
console.log(greetUser());          //"Hello,Guest!"

//Question 11
const isEven = (num) => {
    return num % 2 === 0;
};
console.log(isEven(4));//true

//Question 12
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
function performOperation(a, b, operation) 
{
    return operation(a, b);
}
console.log(performOperation(5, 3, add));//8
console.log(performOperation(5, 3, subtract));//2
console.log(performOperation(5, 3, multiply));//15

//SECTION 2:
//Question 13
const square = (n) => n * n;
console.log(square(6));//36

//Question 14
function findMax(arr)
{
   let max=arr[0];
      for(let i=1; i<arr.length; i++)
      {
         if(arr[i] > max)
         {
            max =arr[i];
         }
   }return max;
}
console.log(findMax([4, 12, 7]))//12

//Question 15
function countVowels(str)
{
   let count=0
   for(let i=1; i< str.length; i++)
   {
      if(str[i]=="a"||str[i]=="e"||str[i]=="i"||str[i]=="o"||str[i]=="u"){
         count++;
   }
}return count;
}console.log(countVowels("javascript"));//3

//Question 16
 function totalPrice(price, taxPercent = 18) 
{
    return price + (price * taxPercent / 100);
}
console.log(totalPrice(100));    // 118
console.log(totalPrice(100, 5)); // 105

//Question 17
function repeat(times, action) 
{
    for (let i = 1; i <= times; i++) 
    {
        action();
    }
}
repeat(3, () => console.log("Hi"));