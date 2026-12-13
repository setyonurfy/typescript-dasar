import type { Category, Product } from "../src/type_alias";

describe("type_alias", function () {
  it("type_alias", function () {
    const category: Category = {
      id: "1",
      nama: "laptop",
    };

    const product: Product = {
      id: 1,
      nama: "asus",
      price: 0,
      category: category,
    };
    console.info(category);
    console.info(product);
  });
});
