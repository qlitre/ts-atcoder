import * as fs from "fs";

const inputArray = fs.readFileSync("/dev/stdin", "utf8").split(/\s/);
let currentIndex = 0;
let outputBuffer = "";

function next() {
  return inputArray[currentIndex++];
}
function nextNum() {
  return +next();
}
function nextBigInt() {
  return BigInt(next());
}
function nexts(n: number) {
  return Array.from({ length: n }, () => next());
}
function nextNums(n: number) {
  return Array.from({ length: n }, () => nextNum());
}
function nextBigInts(n: number) {
  return Array.from({ length: n }, () => nextBigInt());
}

function print(out: string | number | bigint): void;
function print<T>(out: Array<T>, separator: string): void;
function print<T>(
  out: string | number | bigint | Array<T>,
  separator?: string,
) {
  outputBuffer += Array.isArray(out) ? out.join(separator) : out;
}

function println(out: string | number | bigint): void;
function println<T>(out: Array<T>, separator: string): void;
function println<T>(
  out: string | number | bigint | Array<T>,
  separator?: string,
) {
  Array.isArray(out) ? print(out, separator || "") : print(out);
  print("\n");
}

function flush() {
  console.log(outputBuffer);
}

function main() {  
}

main();
flush();
