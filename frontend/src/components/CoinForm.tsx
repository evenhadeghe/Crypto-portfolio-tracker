import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import type { CoinFormData } from "../types/Coin";

interface CoinFormProps {
  onAddCoin: (coin: CoinFormData) => void;
}

function CoinForm({ onAddCoin }: CoinFormProps) {
  const [formData, setFormData] = useState<CoinFormData>({
    coin_name: "",
    symbol: "",
    amount: 0,
    buy_price: 0,
    category: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "amount" || name === "buy_price" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onAddCoin(formData);

    setFormData({
      coin_name: "",
      symbol: "",
      amount: 0,
      buy_price: 0,
      category: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Coin</h2>

      <input
        type="text"
        name="coin_name"
        placeholder="Coin name"
        value={formData.coin_name}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="symbol"
        placeholder="Symbol"
        value={formData.symbol}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={formData.amount}
        onChange={handleChange}
        required
        step="any"
      />

      <input
        type="number"
        name="buy_price"
        placeholder="Buy price"
        value={formData.buy_price}
        onChange={handleChange}
        required
        step="any"
      />

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
        required
      />

      <button type="submit">Add Coin</button>
    </form>
  );
}

export default CoinForm;