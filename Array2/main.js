let numbers = [1, 2, 3, 4, 5, 9, 11];
let media = numbers.reduce((acc, n)=> acc + n, 0) / numbers.length;

console.log(media);

let ValoriMinoriMedia = numbers.filter(n=> n < media);

console.log(ValoriMinoriMedia);

let ValoriMaggioriMedia = numbers.filter(n=> n > media); 

console.log(ValoriMaggioriMedia);
