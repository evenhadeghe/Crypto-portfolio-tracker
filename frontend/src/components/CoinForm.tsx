import { useState, useEffect } from "react";
import type { Coin, CoinFormData } from "../types/Coin";

interface Props {
  onAddCoin: (coin: CoinFormData) => void;
  onUpdateCoin: (coin: CoinFormData) => void;
  editingCoin: Coin | null;
}

function CoinForm({ onAddCoin, onUpdateCoin, editingCoin }: Props) {
  const [formData, setFormData] = useState<CoinFormData>({
    coin_name: "",
    symbol: "",
    amount: 0,
    buy_price: 0,
    category: "",
  });

  useEffect(() => {
    if (editingCoin) {
      setFormData(editingCoin);
    }
  }, [editingCoin]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "amount" || name === "buy_price"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingCoin) {
      onUpdateCoin(formData);
    } else {
      onAddCoin(formData);
    }

    setFormData({
      coin_name: "",
      symbol: "",
      amount: 0,
      buy_price: 0,
      category: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h2>{editingCoin ? "Edit Coin" : "Add Coin"}</h2>

      <input name="coin_name" placeholder="Name" value={formData.coin_name} onChange={handleChange} />
      <input name="symbol" placeholder="Symbol" value={formData.symbol} onChange={handleChange} />
      <input name="amount" type="number" placeholder="Amount" value={formData.amount} onChange={handleChange} />
      <input name="buy_price" type="number" placeholder="Buy Price" value={formData.buy_price} onChange={handleChange} />
      <input name="category" placeholder="Category" value={formData.category} onChange={handleChange} />

      <button type="submit" style={{ marginTop: "10px" }}>
        {editingCoin ? "Update Coin" : "Add Coin"}
      </button>
    </form>
  );
}

export default CoinForm;