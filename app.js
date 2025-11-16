// .......1 დავალება......

for (let i = 0; i < 25; i++) {
  console.log(i);
}

// .......2 დავალება......

let j = 0;
while (j < 10) {
  console.log(j);
  j++;
}

// .......3 დავალება......

let k = 0;
do {
  console.log(k);
  k++;
} while (k < 15);

// .......4 დავალება......

const numbers = [23, 44, 123, 234, 765, 1023, 2368];

for (let i = 0; i < numbers.length; i++) {
  // console.log(numbers[i]);
  if (numbers[i] % 2 == 1) {
    console.log(numbers[i]);
  }
}

// .......5 დავალება......

const currentDay = new Date().getDay();
let dayName;

switch (currentDay) {
  case 0:
    dayName = "კვირა";
    break;
  case 1:
    dayName = "ორშაბათი";
    break;
  case 2:
    dayName = "სამშაბათი";
    break;
  case 3:
    dayName = "ოთხშაბათი";
    break;
  case 4:
    dayName = "ხუთშაბათი";
    break;
  case 5:
    dayName = "პარასკევი";
    break;
  case 6:
    dayName = "შაბათი";
}

console.log(dayName);
