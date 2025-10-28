// Create callback functions for Higher-Order Functions:
// const logEachValue = (arr) => {
 
//   for(let i = 0; i < arr.length; i++){
//        console.log(`Value: ${arr[i]}, index: ${[i]}.`)
//   }

//  };
//  console.log(logEachValue(["a", "b", "c"]));
const logEachValue = (arr) => arr.forEach((value, index) => console.log(`Value: ${value}, index: ${index}.`))
 

//  Given an array of values, you must print each value next to it's index in a single string like: Value: [VALUE], index: [INDEX].

// forEach is the best choice here because we want to execute a side-effect (printing) for every single value in the array

// Usage Example:

// logEachValue(["a", "b", "c"]);
// Console output:
// Value: a, index: 0
// Value: b, index: 1
// const makePeopleHappy = (people) => {
//      for (let keys of people){
//        keys.isHappy = true
//      }
//     // people.name.isHappy = false

//  };
const makePeopleHappy = (arr) => arr.forEach((person) =>  person.isHappy = true)

 


// const getEvenNumbers = (arr) => { 
//   let newArr = []
// for (let i = 0;i <arr.length; i++)
//    if(arr[i] % 2 === 0){
//     newArr.push(arr[i])
//    } 
//    return newArr
// };

const getEvenNumbers = (arr) =>  arr.filter((num) => num % 2 === 0 )
 



// const doubleEveryNumber = (arr) => {
// let newArr = []
//   for(let i = 0; i < arr.length; i++){
//       newArr.push(arr[i] * 2)

//   }
//   return newArr
//  };
const doubleEveryNumber = (arr) => arr.map((num) => num * 2);


const convertToBooleans = (arr) => arr.map((value) => Boolean(value))
 

// Create your own Higher Order Functions:
const myForEach = (arr, callbackFunc) => {
  for (let i = 0; i < arr.length; i++){
    const newValue = callbackFunc(arr[i])
  }
 };
 

const myMap = (array, transform) => {
  const newArray = []
   for (let i = 0; i < array.length; i++) {
     const transformedValue = transform(array[i]);
    newArray.push(transformedValue)
  }
   return newArray
 };

const myFilter = (arr, testFunction) => { 
  const newArray = []
  for (let i = 0; i < arr.length; i++){
    const testFunctionInvoked = testFunction(arr[i])
    
    if(Boolean(testFunctionInvoked)){
      newArray.push(arr[i])
    }
  }
  return newArray
};

const myFind = (arr, test) => {
  for (let i = 0;i < arr.length; i++){
    test(arr[i])
    if(test(arr[i])){
      return arr[i]
    } 
  }
  
 };

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
