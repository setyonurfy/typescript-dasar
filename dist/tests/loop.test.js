describe('loop', () => {
    it('for', () => {
        const array = ['jilong', 'balmon', 'miya'];
        for (let i = 0; i < array.length; i++) {
            console.info(array[i]);
        }
        for (const arr of array) {
            console.info(arr);
        }
        for (const index in array) {
            console.info(array[index]);
        }
    });
    it('whlie', () => {
        let count = 0;
        while (count < 10) {
            count++;
        }
    });
    it('do while', () => {
        let count = 0;
        do {
            console.info(count);
            count++;
        } while (count < 10);
    });
    it('break continue', () => {
        let count = 0;
        do {
            count++;
            if (count == 20) {
                break;
            }
            if (count % 2 == 0) {
                continue;
            }
            console.info(count);
        } while (true);
    });
});
export {};
