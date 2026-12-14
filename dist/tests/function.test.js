describe('function', () => {
    it('function', () => {
        const sayHello = (name) => {
            return `hello ${name}`;
        };
        expect(sayHello('jilong')).toBe('hello jilong');
        const printName = (name) => {
            console.info(`hello ${name}`);
        };
        printName('balmon');
    });
    it('default value', () => {
        const hello = (name = 'guest') => {
            return `hello ${name}`;
        };
        expect(hello()).toBe('hello guest');
        expect(hello('miya')).toBe('hello miya');
    });
    it('rest parameter', () => {
        const sum = (...values) => {
            let total = 0;
            for (const value of values) {
                total += value;
            }
            return total;
        };
        expect(sum(1, 2, 3, 4, 5)).toBe(15);
    });
    it('optional parameter', () => {
        const hero = (name, role) => {
            if (role) {
                return `hero ${name} role ${role}`;
            }
            else {
                return `hero ${name}`;
            }
        };
        expect(hero('jilong')).toBe('hero jilong');
        expect(hero('miya', 'mm')).toBe('hero miya role mm');
    });
    it('overloading', () => {
        const c = (value) => {
            if (typeof value === 'string') {
                return value.toUpperCase();
            }
            if (typeof value === 'number') {
                return value * 10;
            }
        };
        expect(c('balmon')).toBe('BALMON');
        expect(c(5)).toBe(50);
    });
    it('function as parameter', () => {
        const hello = (name, callback) => {
            return `hello ${callback(name)}`;
        };
        const toUpper = (name) => {
            return name.toUpperCase();
        };
        expect(hello('bang', toUpper)).toBe('hello BANG');
        expect(hello('pak', (name) => name.toUpperCase())).toBe('hello PAK');
    });
});
export {};
