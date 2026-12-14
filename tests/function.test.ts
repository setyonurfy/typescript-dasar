describe('function', () => {
  it('function', () => {
    const sayHello = (name: string): string => {
      return `hello ${name}`;
    };
    expect(sayHello('jilong')).toBe('hello jilong');

    const printName = (name: string): void => {
      console.info(`hello ${name}`);
    };

    printName('balmon');
  });

  it('default value', () => {
    const hello = (name: string = 'guest'): string => {
      return `hello ${name}`;
    };
    expect(hello()).toBe('hello guest');
    expect(hello('miya')).toBe('hello miya');
  });

  it('rest parameter', () => {
    const sum = (...values: number[]): number => {
      let total = 0;
      for (const value of values) {
        total += value;
      }
      return total;
    };
    expect(sum(1, 2, 3, 4, 5)).toBe(15);
  });

  it('optional parameter', () => {
    const hero = (name: string, role?: string): string => {
      if (role) {
        return `hero ${name} role ${role}`;
      } else {
        return `hero ${name}`;
      }
    };

    expect(hero('jilong')).toBe('hero jilong');
    expect(hero('miya', 'mm')).toBe('hero miya role mm');
  });

  it('overloading', () => {
    type callme = {
      (value: string): string;
      (value: number): number;
    };
    const c: callme = (value: any): any => {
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
    const hello = (name: string, callback: (name: string) => string): string => {
      return `hello ${callback(name)}`;
    };

    const toUpper = (name: string): string => {
      return name.toUpperCase();
    };

    expect(hello('bang', toUpper)).toBe('hello BANG');
    expect(hello('pak', (name: string): string => name.toUpperCase())).toBe('hello PAK');
  });
});
