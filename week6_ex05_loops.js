let numbers = ["1", "2", "3", "4", "5"];
for (const n of numbers) {
  console.log(n);
}

let i = numbers.length;
while (i > 0) {
  console.log(i);
  i--;
}
for (let i = 0; i < numbers.length; i++) {
  if (i % 2 != 0) {
    console.log(numbers[i]);
  }
}
let sum = 0;
for (let i = 0; i <= numbers.length; i++) {
  sum += i;
}
console.log(sum);
