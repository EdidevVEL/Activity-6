


const log = (...args) => console.log(...args);

log('--- Function Declarations vs Function Expressions ---');

/* 1) Function Declaration (hoisted) */
hoistedDemo(); // works because declarations are hoisted
function hoistedDemo() {
  log('Function Declaration called before its definition: OK ');
}

/* 2) Function Expression (not hoisted the same way) */
try {
  notHoisted(); // ReferenceError if called before assignment
} catch (e) {
  log('Function Expression called before assignment: Error as expected  ->', e.message);
}
const notHoisted = function () {
  log('Function Expression called after assignment: OK ');
};
notHoisted();

/*  Parameters, Arguments,  Return Values */

log('--- Parameters, Arguments & Return Values ---');

function greet(name = 'friend') {
  return `Hello, ${name}!`;
}

const msg1 = greet('Eduardo');
const msg2 = greet();
log(msg1);
log(msg2);

function add(a, b) { return a + b; }
function multiply(a, b = 1) { return a * b; }
log('add(2, 3) =', add(2, 3));
log('multiply(4, 5) =', multiply(4, 5));
log('multiply(7) // uses default b=1 =', multiply(7));

/* Local vs Global Scope */

log('--- Local vs Global Scope ---');

let globalCounter = 0;

function scopeDemo() {
  const localMessage = 'I am local to scopeDemo()';
  globalCounter += 1;

  if (true) {
    let blockScoped = 'I am block-scoped (let)';
    var functionScoped = 'I am function-scoped (var)';
    log(blockScoped);
  }

  try { log('blockScoped here? ->', blockScoped); }
  catch { log('blockScoped here? -> not defined (as expected)'); }

  log('functionScoped here? ->', functionScoped);
  log(localMessage);
  return { localMessage, functionScoped };
}

const scopeResult = scopeDemo();
log('After scopeDemo(), globalCounter =', globalCounter);

try { log(localMessage); }
catch { log('localMessage globally? -> not defined (as expected)'); }

/* Arrow Functions (brief intro)*/

log('--- Arrow Functions ---');

const square = x => x * x;
const sum = (a, b) => a + b;
const now = () => Date.now();
const makeUser = id => ({ id, name: `User${id}` });

log('square(6) =', square(6));
log('sum(4, 9) =', sum(4, 9));
log('now() =', now());
log('makeUser(3) =', makeUser(3));

const nums = [1, 2, 3, 4];
const doubled = nums.map(n => n * 2);
log('doubled via arrow .map():', doubled);

/* More behavior & hoisting comparisons*/

log('--- More on Hoisting ---');

try {
  preAssign(); // OK (function declaration)
  function preAssign() { log('Called preAssign() before its definition: OK '); }
} catch (e) {
  log('Unexpected error calling preAssign():', e.message);
}

try { exprBeforeAssign(); }
catch (e) { log('Calling exprBeforeAssign() before assignment throws (as expected):', e.message); }
const exprBeforeAssign = function () {
  log('exprBeforeAssign() called after assignment: OK ');
};
exprBeforeAssign();

/*Higher-order example*/

log('--- Higher-order Function Example ---');

function applyTwice(fn, value) { return fn(fn(value)); }
const inc = x => x + 1;
log('applyTwice(inc, 5) =', applyTwice(inc, 5));

/* Summary logs */
log('--- Summary ---');
log('We demonstrated:');
log('1) Declarations vs Expressions (hoisting differences).');
log('2) Parameters, arguments, and return values.');
log('3) Local vs global scope (let/const/var).');
log('4) Arrow functions (concise syntax & callbacks).');
log('5) Console logs only (no DOM output).');
