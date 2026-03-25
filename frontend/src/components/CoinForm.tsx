import { useState, useEffect } from "react";
import type { Coin, CoinFormData } from "../types/Coin";

interface Props {
  onAddCoin: (coin: CoinFormData) => void;
  onUpdateCoin: (coin: CoinFormData) => void;
  editingCoin: Coin | null;
}

type CoinFormState = {
  coin_name: string;
  symbol: string;
  amount: string;
  buy_price: string;
  category: string;
};

function CoinForm({ onAddCoin, onUpdateCoin, editingCoin }: Props) {
  const [formData, setFormData] = useState<CoinFormState>({
    coin_name: "",
    symbol: "",
    amount: "",
    buy_price: "",
    category: "",
  });

  useEffect(() => {
    if (editingCoin) {
      setFormData({
        coin_name: editingCoin.coin_name,
        symbol: editingCoin.symbol,
        amount: editingCoin.amount.toString(),
        buy_price: editingCoin.buy_price.toString(),
        category: editingCoin.category,
      });
    }
  }, [editingCoin]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
  
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  
    const coinData: CoinFormData = {
      ...formData,
      amount: parseFloat(formData.amount),
      buy_price: parseFloat(formData.buy_price),
    };
  
    if (editingCoin) {
      onUpdateCoin(coinData);
    } else {
      onAddCoin(coinData);
    }
  
    setFormData({
      coin_name: "",
      symbol: "",
      amount: "",
      buy_price: "",
      category: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "10px",
        marginBottom: "20px",
        background: "#111",
        padding: "15px",
        borderRadius: "10px",
      }}
    >
      <h2 style={{ gridColumn: "span 2" }}>
        {editingCoin ? "Edit Coin" : "Add Coin"}
      </h2>

      <input 
        name="coin_name" 
        placeholder="Name" 
        value={formData.coin_name} 
        onChange={handleChange} 
        />

      <input 
        name="symbol" 
        placeholder="Symbol" 
        value={formData.symbol} 
        onChange={handleChange} 
        />

      <input
        name="amount"
        type="number"
        step="any"
        placeholder="Amount"
        value={formData.amount}
        onChange={handleChange}
      />

      <input
        name="buy_price"
        type="number"
        step="any"
        placeholder="Buy Price"
        value={formData.buy_price}
        onChange={handleChange}
     />

      <input
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
        style={{ gridColumn: "span 2" }}
      />

      <button
        type="submit"
        style={{
          gridColumn: "span 2",
          padding: "10px",
          borderRadius: "8px",
          background: "#4CAF50",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        {editingCoin ? "Update Coin" : "Add Coin"}
      </button>
    </form>
  );
}

export default CoinForm;