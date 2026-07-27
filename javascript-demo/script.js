const users = [
  { id: 1, name: "John", age: 25 },
  { id: 2, name: "Alice", age: 30 },
  { id: 3, name: "Bob", age: 20 },
  { id: 4, name: "David", age: 35 }
];

const filteredUsers = users.filter(user => user.age > 25);
console.log("Filtered Users:", filteredUsers);

const foundUser = users.find(user => user.id === 3);
console.log("Found User:", foundUser);

const totalAge = users.reduce((sum, user) => sum + user.age, 0);
console.log("Total Age:", totalAge);