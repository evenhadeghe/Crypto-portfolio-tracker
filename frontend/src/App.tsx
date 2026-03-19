import { useEffect, useState } from "react";
import api from "./api";
import CoinForm from "./components/CoinForm";
import CoinList from "./components/CoinList";
import type { Coin, CoinFormData } from "./types/Coin";

function App() {
  const [coins, setCoins] = useState<Coin[]>([]);

  const fetchCoins = async () => {
    try {
      const response = await api.get<Coin[]>("/coins");
      setCoins(response.data);
    } catch (error) {
      console.error("Error fetching coins:", error);
    }
  };

  useEffect(() => {
    fetchCoins();
  }, []);

  const addCoin = async (coin: CoinFormData) => {
    try {
      await api.post("/coins", coin);
      fetchCoins();
    } catch (error) {
      console.error("Error adding coin:", error);
    }
  };

  const deleteCoin = async (id: number) => {
    try {
      await api.delete(`/coins/${id}`);
      fetchCoins();
    } catch (error) {
      console.error("Error deleting coin:", error);
    }
  };

  const editCoin = async (coin: Coin) => {
    const updatedCoinName = prompt("New coin name:", coin.coin_name);
    const updatedSymbol = prompt("New symbol:", coin.symbol);
    const updatedAmount = prompt("New amount:", coin.amount.toString());
    const updatedBuyPrice = prompt("New buy price:", coin.buy_price.toString());
    const updatedCategory = prompt("New category:", coin.category);

    if (
      !updatedCoinName ||
      !updatedSymbol ||
      !updatedAmount ||
      !updatedBuyPrice ||
      !updatedCategory
    ) {
      return;
    }

    try {
      await api.put(`/coins/${coin.id}`, {
        coin_name: updatedCoinName,
        symbol: updatedSymbol,
        amount: Number(updatedAmount),
        buy_price: Number(updatedBuyPrice),
        category: updatedCategory,
      });

      fetchCoins();
    } catch (error) {
      console.error("Error updating coin:", error);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto" }}>
      <h1>Crypto Portfolio Tracker</h1>
      <CoinForm onAddCoin={addCoin} />
      <hr style={{ margin: "20px 0" }} />
      <CoinList coins={coins} onDeleteCoin={deleteCoin} onEditCoin={editCoin} />
    </div>
  );
}

export default App;