describe('optinal', function () {
    it('optional', function () {
        function sayHello(nama) {
            if (nama) {
                console.info(`hello ${nama}`);
            }
            else {
                console.info('hello');
            }
        }
        sayHello('jilong');
        const nama = undefined;
        sayHello(nama);
    });
});
export {};
