const arr = [1,2, 3, 4, "ban"];

for(i = 0; i<arr.length; i++) {
    console.log(arr[i]);
}

console.log("uisng for of");

for(ele of arr){
    console.log(ele);
}

console.log("using for in");

for(ele in arr) {
    console.log(ele);
}

console.log("using for each");

arr.forEach((ele) => {
    console.log(ele);
})

console.log("using map");

arr.map((ele) => {
    console.log(ele);
})

const doublearr = arr.map((ele) => {
    return ele * 2
})
console.log(doublearr);
