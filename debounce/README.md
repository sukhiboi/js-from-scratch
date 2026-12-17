# debounce

## Approach

Again we will use the closures as we want to cancel the previous timer, if the fn is called before the timer finished. 

## Where does the timer ID live, and why can the next call cancel the previous timer?

The timer id is again a reference to the variable which is in the denouce fn, hence it stays in the closure which is created when call the denouce fn. That variable stays in the memory as long as the created fn needs it. Because that timer variable is accessible through the created fn, it is able to cancel the fn and update the timer with the new id as all calls for that fn read the same variable....  

Each created fn from the debouce gets its own closure.. meaning the timerId variable is only available for that created fn and every other fn that is debouced gets its own clousre, and its own timer id variable 

## Known limitations

- the current fn doesn't return anything so the result it lost
- it only fire at the trailing edges no option to fire at the start
- there is no max wait, becuase of which a steady stream of fn can delay the call of fn continuously, till the stream stop for more that wait time