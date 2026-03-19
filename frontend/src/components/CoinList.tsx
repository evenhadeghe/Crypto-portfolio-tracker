import type { Coin } from "../types/Coin";

interface CoinListProps {
  coins: Coin[];
  onDeleteCoin: (id: number) => void;
  onEditCoin: (coin: Coin) => void;
}

function CoinList({ coins, onDeleteCoin, onEditCoin }: CoinListProps) {
  return (
    <div>
      <h2>My Portfolio</h2>

      {coins.length === 0 ? (
        <p>No coins added yet.</p>
      ) : (
        coins.map((coin) => (
          <div
            key={coin.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <p><strong>Name:</strong> {coin.coin_name}</p>
            <p><strong>Symbol:</strong> {coin.symbol}</p>
            <p><strong>Amount:</strong> {coin.amount}</p>
            <p><strong>Buy Price:</strong> {coin.buy_price}</p>
            <p><strong>Category:</strong> {coin.category}</p>

            <button onClick={() => onEditCoin(coin)} style={{ marginRight: "10px" }}>
              Edit
            </button>
            <button onClick={() => onDeleteCoin(coin.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default CoinList;