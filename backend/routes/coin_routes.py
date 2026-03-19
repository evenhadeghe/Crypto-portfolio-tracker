from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from database import SessionLocal
from models.coin import Coin
from schemas.coin import CoinCreate, CoinUpdate, CoinResponse

router = APIRouter()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/coins", response_model=CoinResponse, status_code=status.HTTP_201_CREATED)
def create_coin(coin: CoinCreate, db: Session = Depends(get_db)):
    new_coin = Coin(
        coin_name=coin.coin_name,
        symbol=coin.symbol.upper(),
        amount=coin.amount,
        buy_price=coin.buy_price,
        category=coin.category
    )

    db.add(new_coin)
    db.commit()
    db.refresh(new_coin)

    return new_coin


@router.get("/coins", response_model=list[CoinResponse], status_code=status.HTTP_200_OK)
def get_all_coins(db: Session = Depends(get_db)):
    coins = db.query(Coin).all()
    return coins


@router.get("/coins/{coin_id}", response_model=CoinResponse, status_code=status.HTTP_200_OK)
def get_one_coin(coin_id: int, db: Session = Depends(get_db)):
    coin = db.query(Coin).filter(Coin.id == coin_id).first()

    if not coin:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Coin not found"
        )

    return coin


@router.put("/coins/{coin_id}", response_model=CoinResponse, status_code=status.HTTP_200_OK)
def update_coin(coin_id: int, updated_coin: CoinUpdate, db: Session = Depends(get_db)):
    coin = db.query(Coin).filter(Coin.id == coin_id).first()

    if not coin:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Coin not found"
        )

    coin.coin_name = updated_coin.coin_name
    coin.symbol = updated_coin.symbol.upper()
    coin.amount = updated_coin.amount
    coin.buy_price = updated_coin.buy_price
    coin.category = updated_coin.category

    db.commit()
    db.refresh(coin)

    return coin


@router.delete("/coins/{coin_id}", status_code=status.HTTP_200_OK)
def delete_coin(coin_id: int, db: Session = Depends(get_db)):
    coin = db.query(Coin).filter(Coin.id == coin_id).first()

    if not coin:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Coin not found"
        )

    db.delete(coin)
    db.commit()

    return {"message": "Coin deleted successfully"}