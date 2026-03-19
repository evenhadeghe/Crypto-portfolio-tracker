from pydantic import BaseModel, Field


class CoinBase(BaseModel):
    coin_name: str = Field(..., min_length=1, max_length=50)
    symbol: str = Field(..., min_length=1, max_length=10)
    amount: float = Field(..., gt=0)
    buy_price: float = Field(..., ge=0)
    category: str = Field(..., min_length=1, max_length=50)


class CoinCreate(CoinBase):
    pass


class CoinUpdate(CoinBase):
    pass


class CoinResponse(CoinBase):
    id: int

    class Config:
        from_attributes = True