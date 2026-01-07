export interface Currency {
  name: string;
}

export interface CurrencyData {
  [code: string]: Currency;
}

export interface ExchangeRateResponse {
  rates: {
    [code: string]: number;
  };
}
