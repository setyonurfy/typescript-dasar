describe('interface', () => {
    it('interface', () => {
        const seller = {
            id: 1,
            name: 'jilong',
        };
        console.info(seller);
    });
    it('add', function () {
        const add = (value1, value2) => {
            return value1 + value2;
        };
        expect(add(2, 1)).toBe(3);
    });
    it('indexable interface', function () {
        const name = ['jilong', 'balmon', 'saber'];
        console.info(name);
    });
    it('indexable string', function () {
        const dictionary = {
            name: 'jilong',
            role: 'figther',
        };
        expect(dictionary['name']).toBe('jilong');
        expect(dictionary['role']).toBe('figther');
    });
    it('extends', function () {
        const employee = {
            id: '1',
            name: 'jilong',
            divison: 'assasin',
        };
        console.info(employee);
        const manager = {
            id: '2',
            name: 'balmon',
            divison: 'figther',
            numberOfEmployee: 13,
        };
        console.info(manager);
    });
    it('funtion in interface', () => {
        const person = {
            name: 'jilong',
            sayHello: (name) => {
                return `awas ${person.name} di angkat ${name}`;
            },
        };
        console.info(person.sayHello('saber'));
    });
    it('intersection type', () => {
        const d = {
            id: '1',
            name: 'balmon',
        };
        console.info(d);
    });
    it('type assertion', () => {
        const p1 = {
            id: 1,
            name: 'saber',
        };
        const p2 = p1;
        console.info(p2);
    });
});
export {};
