import { CsType } from "../src/enum";
describe("enum", function () {
    it("enum", function () {
        const cust = {
            id: 1,
            name: "a",
            type: CsType.GOLD,
        };
        console.info(cust);
    });
});
