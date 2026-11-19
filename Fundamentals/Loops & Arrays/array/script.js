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

    arrr.push(60); //add at the end

    arrr.shift(0); //remove from start

    delete arrr[3]; // this method is called splice
    

    console.log(arrr);

