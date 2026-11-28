function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

const firstNumber = getFirstElement<number>([7, 14, 21]);
const firstString = getFirstElement<string>(['react', 'vite', 'node']);
const firstBoolean = getFirstElement<boolean>([true, true, false]);

console.log(firstNumber, firstString, firstBoolean);
