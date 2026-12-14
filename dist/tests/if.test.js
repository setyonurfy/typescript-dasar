describe('if', () => {
    it('if statement', () => {
        const nilai = 90;
        if (nilai > 80) {
            console.info('good job');
        }
        else if (nilai > 60) {
            console.info('nice try');
        }
        else {
            console.info('try again');
        }
    });
    it('tenary opt', () => {
        const nilai = 80;
        const n = nilai >= 70 ? 'lulus' : 'remedial';
        console.info(n);
    });
    it('switch', () => {
        const helo = (name) => {
            switch (name) {
                case 'balmon':
                    return 'hi balmon';
                case 'miya':
                    return 'hi miya';
                default:
                    return 'hi';
            }
        };
        console.info(helo('balmon'));
        console.info(helo('miya'));
        console.info(helo('bagong'));
    });
});
export {};
