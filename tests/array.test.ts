describe("array", function () {
  it("array", function () {
    const huruf: string[] = ["a", "b", "c"];
    const angka: number[] = [1, 2, 3];

    console.info(huruf);
    console.info(angka);

    // tidak bisa di ubah
    const read: ReadonlyArray<string> = ["x", "y", "z"];
    // read[0] = "a";
    console.info(read);
  });
});
