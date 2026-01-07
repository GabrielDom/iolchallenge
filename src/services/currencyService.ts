import type { CurrencyData, ExchangeRateResponse } from "../types";

const BASE_URL = "https://api.vatcomply.com";

export const currencyService = {
  async getCurrencies(): Promise<CurrencyData> {
    const response = await fetch(`${BASE_URL}/currencies`);
    if (!response.ok) {
      throw new Error("Error getting currencies");
    }
    return response.json();
  },

  async getExchangeRate(from: string, to: string): Promise<number> {
    const response = await fetch(
      `${BASE_URL}/rates?base=${from}&symbols=${to}`
    );
    if (!response.ok) {
      throw new Error("Error getting exchange rate");
    }
    const data: ExchangeRateResponse = await response.json();
    return data.rates[to];
  },
};
