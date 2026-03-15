from sqlalchemy import Column, Integer, String, Time, JSON, ForeignKey, ARRAY
from sqlalchemy.orm import relationship
from ..database import Base

class Itinerary(Base):
    __tablename__ = "itinerary"

    id = Column(Integer, primary_key=True, index=True)
    trip_id = Column(Integer, ForeignKey("trips.id", ondelete="CASCADE"))
    day = Column(Integer, nullable=False)
    start_time = Column(Time, nullable=False)
    end_time = Column(Time, nullable=False)
    activity = Column(String(255), nullable=False)
    location_id = Column(Integer, ForeignKey("places.id"))
    transport_mode = Column(String(100))
    transport_details = Column(JSON)
    recommendations = Column(ARRAY(String))

    trip = relationship("Trip", back_populates="itineraries")
    location = relationship("Place")
