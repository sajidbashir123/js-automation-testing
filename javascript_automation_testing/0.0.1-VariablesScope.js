// ✅ Introduction:
// Before ES6 (ECMAScript 2015), only "var" was used to declare variables.
// After ES6, "let" and "const" were introduced for better control over scope and mutability.

/*
📌 Scope Explanation:

1. var
   - Scope: Have Function-scoped. (If any variable define incide the function with the keyword "var" can not be access outside that function).
   - Can be re-assigned ✅
   - Can be re-declared ✅

2. let
   - Scope: Block-scoped (anything inside {}). if defined in block {} can be access inside that block {} only.
   - Can be re-assigned ✅
   - Cannot be re-declared in the same scope ❌

3. const
   - Scope: Block-scoped.  ✅
   - Cannot be re-assigned ❌
   - Cannot be re-declared ❌
   - Must be initialized at the time of declaration.
*/

console.log("******************* var ********************");
//********************************************************

// Example using var (function-scoped)
function testvar() {
  if (true) {
    var x = 10;
  }
  console.log(x); // 10 → still accessible outside the if block but in function scope
}
testvar();

//➡️ Explanation:
//Even though x was declared inside if, it can still be accessed anywhere inside the function.

console.log("******************* Let ********************");
//********************************************************

// let → Block Scope
// let is only visible inside the block { } where it is declared.
// 🔹 Example:
function testlet() {
  if (true) {
    let y = 20;
  }
  //console.log(y); // ❌ Error → y is not accessible outside the if block
}
testlet();

// ➡️ Explanation:
// y was declared inside the { } block, so it cannot be accessed outside the block.

console.log("******************* const ********************");
//********************************************************

// Example using const
function testConst() {
  const PI = 3.14;
  console.log("Value of PI:", PI); // ✅ Works fine

  // PI = 3.1415;      // ❌ Error: Assignment to constant variable (can't be reassigned)
  // const PI = 3.141; // ❌ Error: Cannot re-declare
}

testConst();
//console.log("access outside the block", PI); // Not accessible outside of the {} block scope.

// 🧠 Summary:
console.log(`
============================
Summary:
- var   ➤ Function-scoped, reassign & redeclare allowed.
- let   ➤ Block-scoped, reassign allowed,no redeclare.
- const ➤ Block-scoped, no reassign, no redeclare.
============================
`);
