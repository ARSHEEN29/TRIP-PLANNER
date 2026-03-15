from sqlalchemy import Column, Integer, String, Float, Text, JSON
from ..database import Base

class Place(Base):
    __tablename__ = "places"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    rating = Column(Float)
    latitude = Column(Float)
    longitude = Column(Float)
    category = Column(String(100))
    description = Column(Text)
    address = Column(Text)
    photo_url = Column(Text)
    opening_hours = Column(JSON)
    ticket_price = Column(String(100))
    duration_minutes = Column(Integer, default=60)
