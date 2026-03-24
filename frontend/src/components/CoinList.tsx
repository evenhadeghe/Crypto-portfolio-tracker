import type { Coin } from "../types/Coin";

interface Props {
  coins: Coin[];
  onDeleteCoin: (id: number) => void;
  onEditCoin: (coin: Coin) => void;
}

function CoinList({ coins, onDeleteCoin, onEditCoin }: Props) {
  return (
    <div>
      {coins.map((coin) => {
        const value = coin.amount * coin.buy_price;

        return (
          <div
            key={coin.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "10px",
              background: "#fff",
            }}
          >
            <h3>{coin.coin_name} ({coin.symbol})</h3>
            <p>Amount: {coin.amount}</p>
            <p>Buy Price: {coin.buy_price}</p>
            <p>Category: {coin.category}</p>
            <p><strong>Value: {value.toFixed(2)}</strong></p>

            <button onClick={() => onEditCoin(coin)}>Edit</button>
            <button onClick={() => onDeleteCoin(coin.id)} style={{ marginLeft: "10px" }}>
              Delete
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default CoinList;