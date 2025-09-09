//Challenge 2: Speed Detector (Toy Problem)
//Write a program that takes as input the speed of a car e.g 80. If the speed is less than 70, it should print “Ok”. Otherwise, for every 5 km/s above the speed limit (70), it should give the driver one demerit point and print the total number of demerit points

// challenge2.js

function speedDetector(speed) {
  const speedLimit = 70;
  const kmPerDemerit = 5;

  if (speed < speedLimit) {
    return "Ok";
  } else {
    const points = Math.floor((speed - speedLimit) / kmPerDemerit);
    if (points > 12) {
      return "License suspended";
    } else {
      return `Points: ${points}`;
    }
  }
}

//test
console.log(speedDetector(80));
console.log(speedDetector(135));
