let numbers=[10,20,30,40,50];

let arrayd2=[[10,20,30,40],[50,60]];

console.log(numbers);

console.log(arrayd2);

let fruits=["apple","banana","mango","kiwi"];

numbers.push(60);
console.log(numbers);

arrayd2.push([70,80]);

console.log(arrayd2);

let sum=0;
for(let i=0; i<numbers.length; i++){
  sum+=numbers[i]; 
}
console.log("Sum:",sum);

numbers.forEach(function(value){
  sum+=value;
  console.log(value);
});

console.log("Sum:",sum);


let doubles= numbers.map(n=>n*2);  