import type { Seller } from '../src/interface';

describe('interface', () => {
  it('interface', () => {
    const seller: Seller = {
      id: 1,
      name: 'jilong',
    };

    console.info(seller);
  });
});
