let arr = [1, 2, 3, 4, 5, 6];

let arr1 = [7, 8];
let arr2 = [9];

let o = arr.slice(1, 4);
console.log(o);

console.log([1, 2].concat([3, 4]));

["Bilbo", "Gandalf", "Nazgul"].forEach((item, index, array) => {
  // alert(`${item} is at index ${index} in ${array}`);
});

let shop = ["speaker", "keyboard", "lamp"];

shop.forEach((item, index, array) => {
    // alert(`${item} is at index${index} in ${array}`);
}); //here most of the time u will only use item and index, array is not used much 
    //since it does not have much use for logic building 

const search = [10, 1, 2, 3, 4, 5, 6, 7, 8, 9 , 10];

console.log(search.indexOf(7));
console.log(search.indexOf(11));

console.log(search.includes(12));
console.log(search.includes(2));

console.log(search.lastIndexOf(10));
console.log(search.indexOf(10));

const obj = [
  {id: 1, name: "bhargav"},
  {id: 2, name: "rahul"},
  {id: 3, name: "mahek"}
];

console.log(obj.find(gg => gg.id === 1));

console.log(obj.findIndex(item => item.name === "mahek"));

console.log(obj.filter(item => item.id < 2));

let TA = ["goku", "naruto", "ichigo", "luffy"];

let TA1 = TA.map(itemm => itemm.length);

console.log(TA1);

const Users = [ {name: "bhargav"}, {name:"mahek"}, {name:"super-saiyan"}, {name:"bob"}];

const UserList = Users.map(item => ` <li>${item.name}</li>`);

console.log(UserList);


let num = [1, 2, 3, 4];

let double = num.map(item => item * 2);
console.log(double);

let price = [50, 150, 250, 350];

let finalPrice = price.filter(item => "\u20B9" + item > 100,);
// let finalPrice = finalPrice1.map(item => "\u20B9" + item);
console.log(finalPrice);

