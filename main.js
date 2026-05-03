// Task 1: Create the Profile
let profile = [
  "Alex Chen",                          // 0: name
  28,                                   // 1: age
  true,                                 // 2: subscription status (active)
  "Brooklyn, NY",                       // 3: location
  ["rock climbing", "cycling"]      // 4: hobbies (nested array)
];

// Task 2: Access and Log Profile Details
console.log(profile[0]);          // user's name → "Alex Chen"
console.log(profile[4][1]);       // second hobby → "cycling"

// Task 3: Modify the Profile
profile[1] = 29;                  // update age
profile[4].push("hiking");        // add a new hobby

// Task 4: Display the Updated Profile
console.log(profile);
