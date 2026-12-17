# memoize

## Approach

As we want to persist the result called just by the passed fn, hence we are returning a new fn and to make sure that the new fn only memorizes the calls made only by this fn we are putting this in the closure. When using clousre as the fn that is being return is stil refering the variable creation fn scope, so JS don't garbage collect it as it is still being used. It stays in the memory as long as the fn is in the memory. Every new fn get a new memory as it's different instance of the fn call. I implemented this wit the trie data structure. so that the complexity is O(N). We used the JS's Map api to keep track of the args as it can hold js objects for both a key and a value, which allows us to compare the args by reference instead of values.

## Where does the cache live, and why does it persist?

The cache lives in the closure. Each new memoized fn get it's new copy of the case for it's use exclusively.

## Known limitations

- it doesn't handle the failures, if the provided fn when computing for the first time fails, the memory will be set but the output will never be set, and it will still run on the next try.

- What happens if you call f({a: 1}) twice, with a new object each time?
  - 2 entries in the memory will be created, as both of them are new objects, having different memory addresses
- What happens to memory after a million calls with different arguments?
  - we will have a million entries
- If fn is async and its promise rejects, what does the next call get?
  - In this case as the promise return a PromiseResult type object that gets stored in the cache. so later if that promise rejects, the rejection is stored. Then for every repeated call it will return the rejected promise
