/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import "./App.css";
import { useCurrencies, useExchangeRate } from "./hooks/useCurrency";

function App() {
  const [amount, setAmount] = useState<string>("1");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [animate, setAnimate] = useState(false);

  const {
    data: currencies,
    isLoading: loadingCurrencies,
    error: errorCurrencies,
  } = useCurrencies();
  const {
    data: rate,
    isLoading: loadingRate,
    error: errorRate,
  } = useExchangeRate(from, to);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*\.?\d*$/.test(value)) {
      setAmount(value);
    }
  };

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
    if (amount === "") setAmount("1");
  };

  const numericAmount = parseFloat(amount) || 0;
  const result = rate ? (numericAmount * rate).toFixed(2) : "";

  useEffect(() => {
    if (rate !== undefined) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAnimate(true);
      const timeout = setTimeout(() => setAnimate(false), 400);
      return () => clearTimeout(timeout);
    }
  }, [rate, amount]);

  return (
    <>
      <header className="header">Currency converter</header>
      <section className="main-section">
        <div className="exchange-container">
          <form className="exchange-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-field">
              <label
                htmlFor="amount"
                style={{
                  fontWeight: "bold",
                }}
              >
                Amount
              </label>
              <input
                id="amount"
                type="text"
                inputMode="decimal"
                min="0"
                step="0.01"
                value={amount}
                onChange={handleAmountChange}
                placeholder="Ingrese monto"
                autoFocus
                style={{ textAlign: "right" }}
              />
            </div>
            <div className="form-field">
              <label
                htmlFor="from"
                style={{
                  fontWeight: "bold",
                }}
              >
                From
              </label>
              <select
                id="from"
                value={from}
                onChange={(e) => {
                  setFrom(e.target.value);
                  if (amount === "") setAmount("1");
                }}
              >
                {loadingCurrencies ? <option>Loading...</option> : null}
                {errorCurrencies ? <option>Error</option> : null}
                {currencies &&
                  Object.entries(currencies).map(([code, { name }]: any) => (
                    <option key={code} value={code}>
                      {code} - {name}
                    </option>
                  ))}
              </select>
            </div>
            <button
              className="swap-btn"
              onClick={handleSwap}
              title="Intercambiar monedas"
              type="button"
            >
              $
            </button>
            <div className="form-field">
              <label
                htmlFor="to"
                style={{
                  fontWeight: "bold",
                }}
              >
                To
              </label>
              <select
                id="to"
                value={to}
                onChange={(e) => {
                  setTo(e.target.value);
                  if (amount === "") setAmount("1");
                }}
              >
                {loadingCurrencies ? <option>Loading...</option> : null}
                {errorCurrencies ? <option>Error</option> : null}
                {currencies &&
                  Object.entries(currencies).map(([code, { name }]: any) => (
                    <option key={code} value={code}>
                      {code} - {name}
                    </option>
                  ))}
              </select>
            </div>
          </form>
          <div className="content-wrapper">
            <div className={`exchange-result${animate ? " animate" : ""}`}>
              {loadingRate ? <span>Calculating...</span> : null}
              {errorRate ? <span>Error fetching rate</span> : null}
              {!loadingRate && !errorRate && rate && (
                <div className="result-content">
                  <p>
                    {amount || 0} {(currencies as any)[from]?.name || from} ={" "}
                  </p>
                  <strong>
                    {result} {(currencies as any)[to]?.name || to}
                  </strong>
                  <p className="inverse-rate">
                    1 {(currencies as any)[to]?.name || to} ={" "}
                    {(1 / rate).toFixed(4)}{" "}
                    {(currencies as any)[from]?.name || from}
                  </p>
                </div>
              )}
            </div>
            <div className="info-card">
              <div className="info-header">
                <p>
                  We use the mid-market rate for our Converter. This is for
                  informational purposes only. You wont recieve this rate when
                  sending money.
                </p>
              </div>
              <div className="info-content"></div>
              <div className="last-updated">
                <p className="conversion-info">
                  {currencies ? (currencies as any)[from]?.name || from : from}{" "}
                  → {currencies ? (currencies as any)[to]?.name || to : to}{" "}
                  conversion
                </p>
                <p>
                  Last updated:{" "}
                  {new Date().toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default App;
