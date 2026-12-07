let age = 101;
let message = (age < 18) ? 'child' :
  (age < 65) ? 'adult' :
  (age < 100) ? 'elderly' :
  'centenarian';
console.log(message)