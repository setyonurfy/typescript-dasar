describe("union", function () {
    it("union", function () {
        let sample = "a";
        console.info(sample);
        sample = 100;
        console.info(sample);
        sample = true;
        console.info(sample);
    });
    it("union", function () {
        function proses(value) {
            if (typeof value === "string") {
                return value.toUpperCase();
            }
            else if (typeof value === "number") {
                return value + 2;
            }
            else {
                return !value;
            }
        }
        expect(proses("a")).toBe("A");
        expect(proses(8)).toBe(10);
        expect(proses(true)).toBe(false);
    });
});
export {};
