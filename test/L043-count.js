// L043-count: count over arrays, objects, sets and strings. Expected outcomes are OPA v1.23.0's.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const run = (query, extra = {}) => rego({ query, ...extra });
const bound = (query, extra) => JSON.parse(run(query, extra)).map((row) => row.bindings?.x);

test('count of arrays, objects and sets', () => {
  assert.deepEqual(bound('x := count([])'), [0]);
  assert.deepEqual(bound('x := count([1, 2, 3, 4])'), [4]);
  assert.deepEqual(bound('x := count([[1], {"a": 1}, {1, 2}])'), [3]);
  assert.deepEqual(bound('x := count({})'), [0]);
  assert.deepEqual(bound('x := count({"v1": "hello", "v2": "goodbye"})'), [2]);
  assert.deepEqual(bound('x := count({1: "a", [1]: "b", {"k": 1}: "c"})'), [3]);
  assert.deepEqual(bound('x := count(set())'), [0]);
  assert.deepEqual(bound('x := count({1, 2, 2, 1.0})'), [2]);
  assert.deepEqual(bound('x := count({"a", "b", "c"})'), [3]);
});

test('count of strings counts code points, not UTF-16 units', () => {
  assert.deepEqual(bound('x := count("")'), [0]);
  assert.deepEqual(bound('x := count("abcde")'), [5]);
  assert.deepEqual(bound('x := count("åäö")'), [3]);
  assert.deepEqual(bound('x := count("😀")'), [1]);
  assert.deepEqual(bound('x := count("😀a")'), [2]);
  assert.deepEqual(bound('x := count("日本語")'), [3]);
  assert.deepEqual(bound('x := count("héllo")'), [5]);
  assert.deepEqual(bound('x := count("e\\u0301")'), [2]);
});

test('count with an output argument and over documents', () => {
  assert.deepEqual(bound('count([1, 2, 3], x)'), [3]);
  assert.deepEqual(bound('x := count(input.xs)', { input: '{"xs":[1,2,3,4]}' }), [4]);
  assert.deepEqual(bound('x := count(data.b)', { data: '{"b":{"v1":"hello","v2":"goodbye"}}' }), [2]);
  assert.deepEqual(bound('x := count(input.s)', { input: '{"s":"😀😀"}' }), [2]);
});

test('a bad operand is undefined when not strict, the first error when strict', () => {
  for (const [input, type] of [['{"foo":null}', 'null'], ['{"foo":true}', 'boolean'], ['{"foo":5}', 'number']]) {
    assert.equal(run('x := count(input.foo)', { input }), '[]');
    assert.throws(
      () => run('x := count(input.foo)', { input, strict: true }),
      (err) => err.name === 'RegoError'
        && err.code === 'eval_type_error'
        && err.message === `count: operand 1 must be one of {array, object, set, string} but got ${type}`,
    );
  }
});
