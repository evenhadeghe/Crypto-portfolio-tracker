from sqlalchemy import Column, Integer, String, Float
from database import Base


class Coin(Base):
    __tablename__ = "coins"

    id = Column(Integer, primary_key=True, index=True)
    coin_name = Column(String, nullable=False)
    symbol = Column(String, nullable=False)
    amount = Column(Float, nullable=False)
    buy_price = Column(Float, nullable=False)
    category = Column(String, nullable=False)