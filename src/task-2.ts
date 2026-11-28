interface Product {
  readonly id: number;
  name: string;
  price: number;
  inStock: boolean;
  description?: string;
}

const product: Product = {
  id: 7,
  name: 'USB-C hub',
  description: 'Seven ports in one compact adapter',
  price: 1299,
  inStock: true,
};

console.log(product);
