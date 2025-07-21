import "./App.css";
import { BsCurrencyExchange } from "react-icons/bs";
import { FaMoneyBill } from "react-icons/fa6";
import { FaExchangeAlt } from "react-icons/fa";
import { useEffect, useState } from "react";

function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurreny, setToCurrency] = useState("TRY");
  const [exchangeRate, setExchangeRate] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchExchangeRate = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`
        );
        const data = await response.json();
        setExchangeRate(data.rates[toCurreny]);
      } catch (error) {
        alert("Döviz kuru çekilirken hata oluştu: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchExchangeRate();
  }, [fromCurrency, toCurreny]);

  const handleAmountChange = (e) => {
    setAmount(e.target.value);
  };

  const handleFromCurrencyChange = (e) => {
    setFromCurrency(e.target.value);
  };

  const handleToCurrencyChange = (e) => {
    setToCurrency(e.target.value);
  };

  const currencies = ["USD", "EUR", "GBP", "TRY", "KHR", "AUD", "CAD", "JPY"];

  const inputGroupClass = "relative w-full flex-1 basis-0 h-[52px]";
  const inputIconClass =
    "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl z-10";
  const inputClass =
    "w-full h-[52px] pl-10 pr-4 border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-200 text-base";

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8 flex items-center justify-center gap-3">
              <BsCurrencyExchange className="text-blue-500" />
              Döviz Çevirici
            </h1>

            <div className="space-y-6">
              <div className="flex flex-col gap-10">
                <div className={inputGroupClass}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Miktar
                  </label>
                  <div className="relative">
                    <FaMoneyBill className={inputIconClass} />
                    <input
                      onChange={handleAmountChange}
                      placeholder="Kaç para çevireceksin?"
                      type="number"
                      className={inputClass}
                      min={0}
                      value={amount}
                    />
                  </div>
                </div>

                <div className={inputGroupClass}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Çevrilecek Para
                  </label>
                  <div className="relative">
                    <FaExchangeAlt className={inputIconClass} />
                    <select
                      value={fromCurrency}
                      onChange={handleFromCurrencyChange}
                      className={inputClass}
                    >
                      {currencies.map((currency) => (
                        <option key={currency} value={currency}>
                          {currency}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={inputGroupClass}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hedef Para
                  </label>
                  <div className="relative">
                    <FaExchangeAlt className={inputIconClass} />
                    <select
                      onChange={handleToCurrencyChange}
                      className={inputClass}
                      value={toCurreny}
                    >
                      {currencies.map((currency) => (
                        <option key={currency} value={currency}>
                          {currency}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="bg-gray-100 rounded-xl p-6 text-center">
                  {loading ? (
                    <div className="animate-pulse">
                      <div className="h-8 bg-gray-200 rounded w-3/4 mx-auto"></div>
                    </div>
                  ) : (
                    <div>
                      <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 flex items-center justify-center gap-3">
                        <span>
                          {amount} {fromCurrency}
                        </span>
                        <FaExchangeAlt className="text-blue-500" />
                        <span>
                          {(amount * exchangeRate).toFixed(2)} {toCurreny}
                        </span>
                      </h2>
                      <p className="text-sm text-gray-500 mt-2 flex items-center justify-center gap-2">
                        <BsCurrencyExchange />1 {fromCurrency} ={" "}
                        {exchangeRate?.toFixed(4)} {toCurreny}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center text-white text-sm">
            <p>Son güncelleme: {new Date().toLocaleString("tr-TR")}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
