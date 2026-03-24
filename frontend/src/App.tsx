import { useEffect, useState } from "react";
import api from "./api";
import CoinForm from "./components/CoinForm";
import CoinList from "./components/CoinList";
import type { Coin, CoinFormData } from "./types/Coin";

function App() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [editingCoin, setEditingCoin] = useState<Coin | null>(null);

  const fetchCoins = async () => {
    try {
      const res = await api.get<Coin[]>("/coins");
      setCoins(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCoins();
  }, []);

  const addCoin = async (coin: CoinFormData) => {
    await api.post("/coins", coin);
    fetchCoins();
  };

  const updateCoin = async (coin: CoinFormData) => {
    if (!editingCoin) return;

    await api.put(`/coins/${editingCoin.id}`, coin);
    setEditingCoin(null);
    fetchCoins();
  };

  const deleteCoin = async (id: number) => {
    await api.delete(`/coins/${id}`);
    fetchCoins();
  };

  const totalValue = coins.reduce(
    (sum, c) => sum + c.amount * c.buy_price,
    0
  );

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h1>Crypto Portfolio Tracker</h1>

      <h2>Total Value: {totalValue.toFixed(2)}</h2>

      <CoinForm
        onAddCoin={addCoin}
        onUpdateCoin={updateCoin}
        editingCoin={editingCoin}
      />

      <hr />

      <CoinList
        coins={coins}
        onDeleteCoin={deleteCoin}
        onEditCoin={setEditingCoin}
      />
    </div>
  );
}

export default App;