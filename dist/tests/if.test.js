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
});
export {};
