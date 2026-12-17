# L043-count

`count` over arrays, objects, sets and strings, as OPA v1.23.0's `builtinCount` answers it.

- An array counts its elements; an object its keys; a set its elements (equal values are one element, so
  `count({1, 2, 2, 1.0})` is 2).
- A string counts its code points (Go's runes): `count("😀")` is 1, `count("héllo")` is 5, and a combining
  mark counts separately from its base letter.
- Any other operand (null, boolean, number) throws `eval_type_error`:
  `count: operand 1 must be one of {array, object, set, string} but got <type>`. Not strict, the call is
  undefined; strict, the query answers that error.

The module retires `count` from L005-eval's `SIMPLE_BUILTINS` stopgap (which counted UTF-16 units and left a
bad operand undefined), so the evaluator's builtin-table path calls this leaf's function, output argument and
strict errors included.
