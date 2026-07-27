let arr=[10,20,30,40,50,60,70,80,90,100]
let count={};

for(let num of arr){
    count[num]=(count[num] || 0) + 1;
}

console.log(count);

