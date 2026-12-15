# memoize

## Approach

As we want to persist the result called just by the passed fn, hence we are returning a new fn and to make sure that the new fn only memorizes the calls made only by this fn we are putting this in the closure. I implemented this wit the trie data structure. so that the complexity is O(N). We used the JS's Map api to keep track of the args as it can hold js objects for both a key and a value, which allows us to compare the args by reference instead of values. 

## Where does the cache live, and why does it persist?

The cache lives in the closure. Each new memoized fn get it's new copy of the case for it's use exclusively.

## Known limitations

- it doesn't handle the failures, if the provided fn when computing for the first time fails, the memory will be set but the output will never be set, and it will keep failing on all calls

- What happens if you call f({a: 1}) twice, with a new object each time?
  - 2 entries in the memory will be created, as both of them are new objects, having different memory addresses
- What happens to memory after a million calls with different arguments?
  - we will have a million entries
- If fn is async and its promise rejects, what does the next call get?
  - I think an async fn will return the Promise object and that will be store in teh memory and will be reutrn everytime... and we will see the error, but all the further calls will still execute.
