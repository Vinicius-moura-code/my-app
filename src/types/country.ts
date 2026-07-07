export type Country = {
  code: string;
  name: string;
  capital?: string | null;
  emoji: string;
  continent: {
    name: string;
  };
  currencies: {
    code: string;
    name: string;
    symbol?: string | null;
  }[];
};

export type TaskCountry = {
  code: string;
  name: string;
  capital?: string;
  emoji?: string;
  continent?: string;
  currency?: string;
};
