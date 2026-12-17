// L043-count: count over arrays, objects, sets and strings (code points). Its row is in DESIGN.md "Leaves".
//
// OPA's count (topdown/builtins.go: builtinCount) answers the number of elements of an array, object or set,
// and the number of runes of a string: Go's utf8.RuneCountInString, so a character outside the BMP counts once
// and a combining mark counts separately, as a code point does. Any other operand is an eval_type_error naming
// the four accepted types in catalogue order: `count: operand 1 must be one of {array, object, set, string} but
// got <type>`. Whether that error stops the query or only leaves the call undefined is the evaluator's business
// (DESIGN.md "Builtin errors, strict and not"); this builtin always throws it.
//
// L005-eval answers `count` inside the evaluator (eval/eval/builtins.js SIMPLE_BUILTINS) as a stopgap until this
// leaf lands, and that stopgap counts a string in UTF-16 units and leaves a bad operand undefined instead of
// raising. Registering the table entry alone would never be reached, so this module also retires the name from
// SIMPLE_BUILTINS: from then on the evaluator's builtin-table path (output argument, strict errors and all)
// calls the function below, which is the form DESIGN.md "Builtins" gives a builtin.

import { SIMPLE_BUILTINS } from '../eval/eval/builtins.js';
import { num } from '../core/number.js';
import { operandOf } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { isString } from '../core/value.js';

SIMPLE_BUILTINS.delete('count');

function count([value]) {
  operandOf('count', 1, value, 'array', 'object', 'set', 'string');
  if (isString(value)) return num(BigInt([...value].length));
  return num(BigInt(value.length ?? value.size));
}

defineBuiltin('count', { fn: count });
