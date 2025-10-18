import {Product}  from '../data/products.js';

describe('test suite: Product',()=>{
  it('has correct properties and methods',()=>{
    const product = new Product();

    expect(product.name).toEqual('basketball');
    expect(product.getPrice()).toEqual('$20.95');
  });
});