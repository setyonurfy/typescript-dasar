export enum CsType {
  PLATINUM = "PLATINUM",
  REGULAR = "REGULAR",
  GOLD = "GOLD",
}

export type Customer = {
  id: number;
  name: string;
  type: CsType;
};
