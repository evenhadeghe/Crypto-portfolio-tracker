export interface Coin {
    id: number;
    coin_name: string;
    symbol: string;
    amount: number;
    buy_price: number;
    category: string;
  }
  
  export interface CoinFormData {
    coin_name: string;
    symbol: string;
    amount: number;
    buy_price: number;
    category: string;
  }