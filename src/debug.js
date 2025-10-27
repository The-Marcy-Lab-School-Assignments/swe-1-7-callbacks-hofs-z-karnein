const myEvery = (arr, callback) => {
  for (const value of arr) {
    if (!callback(value)) {return false 

    }
       
    
    ; 
  }
 return true;
};

const sortUsersBy = (users, sortingCallback) => {
  return [...users].sort(sortingCallback);  // .sort() expects you to pass the callback function itself, not the result of calling it. So take away parentheses 
};

const logEachName = (names) => {
  return names.forEach(console.log);  //parentheses makes it runs immediately, before forEach even starts.
};                       // logs undefined, and then passes that undefined result into forEach.



const logEachUserBio = (users) => {
  return users.forEach(user => console.log(user.bio));
};

module.exports = {
  myEvery,
  sortUsersBy,
  logEachName,
  logEachUserBio,
};
