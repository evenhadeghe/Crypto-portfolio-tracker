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
              border: "1px solid #222",
              padding: "15px",
              marginBottom: "12px",
              borderRadius: "12px",
              background: "#111",
              boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
            }}
          >
            <h3>
              {coin.coin_name} ({coin.symbol})
            </h3>

            <p>Amount: {coin.amount}</p>
            <p>Buy Price: {coin.buy_price}</p>
            <p>Category: {coin.category}</p>

            <p><strong>Value: {value.toFixed(2)}</strong></p>

            <button
              onClick={() => onEditCoin(coin)}
              style={{
                background: "#2196F3",
                color: "white",
                border: "none",
                padding: "6px 10px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Edit
            </button>

            <button
              onClick={() => onDeleteCoin(coin.id)}
              style={{
                background: "#f44336",
                color: "white",
                border: "none",
                padding: "6px 10px",
                borderRadius: "6px",
                marginLeft: "8px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default CoinList;