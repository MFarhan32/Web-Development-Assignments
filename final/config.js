// Personal numbers from my roll number FA24-BCS-067
const N = 67;
const P = (N % 5) + 8; // number of products in the database = 10
const Q = (N % 5) + 3; // largest quantity of one product in a cart = 5
const T = N * 100; // order amount (Rs.) from which shipping is free = 6700
const SHIPPING = 200; // shipping charges (Rs.) below T

module.exports = { N, P, Q, T, SHIPPING };
