export interface Employee {
  id: string;
  name: string;
  divison: string;
}

export interface Manager extends Employee {
  numberOfEmployee: number;
}
