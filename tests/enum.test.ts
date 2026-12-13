import { type Customer, CsType } from "../src/enum";

describe("enum", function () {
  it("enum", function () {
    const cust: Customer = {
      id: 1,
      name: "a",
      type: CsType.GOLD,
    };

    console.info(cust);
  });
});
