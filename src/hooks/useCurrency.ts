import { useQuery } from "@tanstack/react-query";
import { currencyService } from "../services/currencyService";

export function useCurrencies() {
  return useQuery({
    queryKey: ["currencies"],
    queryFn: currencyService.getCurrencies,
    staleTime: 1000 * 60 * 60,
  });
}

export function useExchangeRate(from: string, to: string) {
  return useQuery({
    queryKey: ["exchange", from, to],
    queryFn: () => currencyService.getExchangeRate(from, to),
    enabled: !!from && !!to,
  });
}
