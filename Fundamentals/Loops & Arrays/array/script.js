const arr = ["red", "orange", "blue", "yellow", "white", "black"];
arr[6] = "green";

// alert(arr.pop());
// alert( arr.push("purple"));
//push and pop works with the last character of array 


// alert( arr.shift());
// alert( arr.unshift("pink"));
//shift and unshift works same as push and pop 
//but with first character of arry


// alert(arr);
//note: the reason to use at to show last character is in large array
//we do not know what is last position for that we can use at(-1)
console.log(arr);

let fruits = ["apple", "mango", "strabarry", "pear", "orange", "pinapple"];

for(let fruit of fruits)
{
    // alert(fruit);
}
 arrr = [10, 20, 30, 40, 50];

    arrr.splice(1, 0, 11, 12, 13, 14, 15);
    // delete arrr[3]; // this method is called splice
    


numbers = [1, 2, 5];

numbers.splice(-1, 0, 3, 4);

arr1 = ["one", "two"];
arr2 = ["zero"];

alert( arr1.concat(["four", "five", "six"], arr2));

 arr1.splice(0, 0,...arr2);
 console.log(arr1);