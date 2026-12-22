// STEP 1
const favMovies = ["Avatar", "Antman", "Jarhead", "The Outpost", "Sniper"];
console.log(favMovies[1]);

//STEP 2
const movies = new Array(5);
movies[0] = "Avatar";
movies[1] = "Antman";
movies[2] = "Jarhead";
movies[3] = "The Outpost";
movies[4] = "Sniper";

console.log(movies[0]);

//STEP 3
const movies1 = new Array(5);
movies1[0] = "Avatar";
movies1[1] = "Antman";
movies1[2] = "Superman";
movies1[3] = "Jarhead";
movies1[4] = "The Outpost";
movies1[5] = "Sniper";

console.log(movies1.length);

//STEP 4
const movies2 = [
  "Avatar",
  "Antman",
  "Superman",
  "Jarhead",
  "The Outpost",
  "Sniper",
];

delete movies2[0];
//STEP 5
const movies3 = [
  "Avatar",
  "Antman",
  "Superman",
  "Jarhead",
  "The Outpost",
  "Sniper",
  "Dead Pool",
];
for (let i in movies3) {
  console.log(movies3[i]);
}
//STEP 6
const movies4 = [
  "Avatar",
  "Antman",
  "Superman",
  "Jarhead",
  "The Outpost",
  "Sniper",
  "Dead Pool",
];
for (let i of movies4) {
  console.log(i);
}
//STEP 7
const movies5 = [
  "Avatar",
  "Antman",
  "Superman",
  "Jarhead",
  "The Outpost",
  "Sniper",
  "Dead Pool",
];

for (let i of movies5) {
  console.log(i);
}
console.log(movies5.sort());

//STEP 8
const movies6 = ["Avatar", "Antman", "Superman", "Jarhead"];
const leastFavMovies = ["The Outpost", "Sniper", "Dead Pool"];
console.log(movies6);
console.log(leastFavMovies);
//STEP 9
const movies7 = ["Avatar", "Antman", "Superman", "Jarhead"];
const leastFavMovies1 = movies7.concat("The Outpost", "Sniper", "Dead Pool");
console.log(leastFavMovies.reverse());

//STEP 10
const movies8 = ["Avatar", "Antman", "Superman", "Jarhead"];
const leastFavMovies2 = movies8.concat("The Outpost", "Sniper", "Dead Pool");
console.log(leastFavMovies.length - 1);

//STEP 11
const movies9 = ["Avatar", "Antman", "Superman", "Jarhead"];
const leastFavMovies3 = movies9.concat("The Outpost", "Sniper", "Dead Pool");
console.log(leastFavMovies[0]);

//STEP 12
let movies10 = [
  "Avatar",
  "Antman",
  "Superman",
  "Jarhead",
  "The Outpost",
  "Sniper",
  "Dead Pool",
];
movies10.splice(3, 3, "Rambo", "Moana", "Fist of Furry");
console.log(movies10);
//STEP 13
let movies11 = [
  ["Avatar 1", 1],
  ["Antman 2", 2],
  ["Superman 3", 3],
  ["Jarhead 4", 4],
  ["Sniper 5", 5],
];

const result = movies11.filter(function (item) {
  return item[0];
});

console.log(result);

//STEP 14
let employees = ["James", "Jane", "Harry", "Hero", "King"];
let showEmployees = function () {
  console.log();
};
//STEP 15

function filterValues(arr) {
  arr = arr.filter(isEligible);
  return arr;
}

function isEligible(value) {
  if (value !== false || value !== null || value !== 0 || value !== "") {
    return value;
  }
}

console.log(filterValues([58, "", "abcd", true, null, false, 0]));
//STEP 16
let a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
let i = Math.floor(Math.random() * a.length);
let r = a[i];
console.log(r);

// //STEP 17
let arr = [44, 28, 18, 55, 68, 11, 70];
let largest = Math.max(...arr);
console.log(largest);
