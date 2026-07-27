//take a 3d array assign values and sum of all elements in array.
const arr = [
  [[1, 2], [3, 4]],
  [[5, 6], [7, 8]],
  [[9, 10], [11, 12]]
];

const total = arr.reduce(
  (sum, layer) =>
    sum +
    layer.reduce(
      (layerSum, row) =>
        layerSum +
        row.reduce((rowSum, value) => rowSum + value, 0),
      0
    ),
  0
);

console.log("Sum of all elements:", total);