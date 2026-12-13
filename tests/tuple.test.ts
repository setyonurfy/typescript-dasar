describe("tuple", function () {
  it("tuple", function () {
    //tidak bisa di ubah
    const person: readonly [string, string, number] = ["jilong", "saber", 1];

    // person[0] = "balmon";
    console.info(person);
  });
});
