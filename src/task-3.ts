interface Product {
  id: number;
  name: string;
  price: number;
}

const usernames: string[] = ['taras', 'iryna', 'oleh', 'daria'];
const ratings: number[] = [5, 4, 4, 3, 5];
const products: Product[] = [
  { id: 101, name: 'Smartphone', price: 18900 },
  { id: 102, name: 'Charger', price: 650 },
  { id: 103, name: 'Power bank', price: 1400 },
];

console.log(usernames, ratings, products);
