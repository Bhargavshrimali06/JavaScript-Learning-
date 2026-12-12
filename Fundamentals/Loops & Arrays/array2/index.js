let arr = [1, 2, 3, 4, 5, 6];

let arr1 = [7, 8];
let arr2 = [9];

let o = arr.slice(1, 4);
console.log(o);

console.log([1, 2].concat([3, 4]));

["Bilbo", "Gandalf", "Nazgul"].forEach((item, index, array) => {
  alert(`${item} is at index ${index} in ${array}`);
});

let shop = ["speaker", "keyboard", "lamp"];

shop.forEach((item, index, array) => {
    alert(`${item} is at index${index} in ${array}`);
});