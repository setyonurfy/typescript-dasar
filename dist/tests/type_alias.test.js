describe("type_alias", function () {
    it("type_alias", function () {
        const category = {
            id: "1",
            nama: "laptop",
        };
        const product = {
            id: 1,
            nama: "asus",
            price: 0,
            category: category,
        };
        console.info(category);
        console.info(product);
    });
});
export {};
