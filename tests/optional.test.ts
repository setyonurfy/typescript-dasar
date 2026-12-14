describe('optinal', function () {
  it('optional', function () {
    function sayHello(nama?: string) {
      if (nama) {
        console.info(`hello ${nama}`);
      } else {
        console.info('hello');
      }
    }
    sayHello('jilong');
    const nama: string | undefined = undefined;
    sayHello(nama);
  });
});
