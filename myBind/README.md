# myBind

## Approach

This myBind returns a new function, which calls the original fn with the provided thisArg and prepends the provided arg with the args coming from later invocation of the returned function. 

When the fn is called with the `new` keyword, we use the passed `this` instead of the `thisArg` so that the return fn points to the `this` created by the `new` keyword invocation pattern.

## Why does a method lose its `this` as a callback, and how does bind fix it?

It doesn't looses `this`.... it never owned a `this`.. I resolves refer the `this` based on how the method was called.

If the method was called like `setTimeout(home.moveFan, 100)`, then the `this` for the moveFan is whatever setTimeout has at the time of invocation of the moveFan method... because just the reference of the moveFan was passed not the whole execution context... so in the execution context of setTimeout whatever is `this`, that will be accessed and used.

The bind fixes that by creating a new fn and passing an explicit this to the method.

## Known limitations

- p instanceof P is false, while the built-in gives true.
- name and length aren't set. The built-in gives "bound greet" and the length of the remaining parameters.
- new on a bound arrow function works, but the built-in throws "not a constructor".
- Binding a class and calling it with new throws, because apply can't call a class.


