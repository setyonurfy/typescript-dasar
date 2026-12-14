import type { Employee, Manager } from '../src/extends';
import type { Seller } from '../src/interface';
import type { Person } from '../src/person';

describe('interface', () => {
  it('interface', () => {
    const seller: Seller = {
      id: 1,
      name: 'jilong',
    };

    console.info(seller);
  });

  it('add', function () {
    interface Addfunction {
      (value1: number, value2: number): number;
    }

    const add: Addfunction = (value1, value2) => {
      return value1 + value2;
    };

    expect(add(2, 1)).toBe(3);
  });

  it('indexable interface', function () {
    interface stringArray {
      [index: number]: string;
    }

    const name: stringArray = ['jilong', 'balmon', 'saber'];
    console.info(name);
  });

  it('indexable string', function () {
    interface stringDictionary {
      [key: string]: string;
    }

    const dictionary = {
      name: 'jilong',
      role: 'figther',
    };

    expect(dictionary['name']).toBe('jilong');
    expect(dictionary['role']).toBe('figther');
  });

  it('extends', function () {
    const employee: Employee = {
      id: '1',
      name: 'jilong',
      divison: 'assasin',
    };

    console.info(employee);

    const manager: Manager = {
      id: '2',
      name: 'balmon',
      divison: 'figther',
      numberOfEmployee: 13,
    };

    console.info(manager);
  });

  it('funtion in interface', () => {
    const person: Person = {
      name: 'jilong',
      sayHello: (name) => {
        return `awas ${person.name} di angkat ${name}`;
      },
    };

    console.info(person.sayHello('saber'));
  });

  it('intersection type', () => {
    interface Name {
      name: string;
    }

    interface Id {
      id: string;
    }

    type Domain = Name & Id;

    const d: Domain = {
      id: '1',
      name: 'balmon',
    };

    console.info(d);
  });

  it('type assertion', () => {
    const p1: any = {
      id: 1,
      name: 'saber',
    };

    const p2: Person = p1 as Person;
    console.info(p2);
  });
});
