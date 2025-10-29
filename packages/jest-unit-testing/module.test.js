// module.test.js
import mut from './module.js'; // MUT = Module Under Test

test('Testing sum -- success', () => {
  const expected = 30;
  const got = mut.sum(12, 18);
  expect(got).toBe(expected);
});

test('Testing div -- success', () => {
    const expected = 2;
    const got = mut.div(10, 5);
    expect(got).toBe(expected);
});

test('Testing div -- success', () => {
    const expected = Infinity;
    const got = mut.div(10, 0);
    expect(got).toBe(expected);
});

test('Testing containsNumbers -- success', () => {
    const expected = true;
    const got = mut.containsNumbers('th1sp4ss');
    expect(got).toBe(expected);
});

test('Testing containsNumbers -- success', () => {
    const expected = true;
    const got = mut.containsNumbers('waasddddddddddddddddddddddddddddddddddddd9dddddddddddddddddddddddddddddd');
    expect(got).toBe(expected);
});

// bug spotted -- inputted a space and should return a false but the test passes instead
test('Testing containsNumbers -- success', () => {
    const expected = false;
    const got = mut.containsNumbers('');
    expect(got).toBe(expected);
});

