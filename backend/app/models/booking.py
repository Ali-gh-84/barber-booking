
import enum
from datetime import datetime

from sqlalchemy import (
    ForeignKey,
    DateTime,
    Enum,
    Integer,
    CheckConstraint,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base


class BookingStatus(str, enum.Enum):
    PENDING = "pending"
    CONFIRMED = "confirmed"
    CANCELLED = "cancelled"
    COMPLETED = "completed"


class Booking(Base):
    __tablename__ = "bookings"

    __table_args__ = (
        CheckConstraint(
            "end_at > start_at",
            name="ck_booking_valid_time",
        ),
        CheckConstraint(
            "price_at_booking >= 0",
            name="ck_booking_valid_price",
        ),
    )

    id: Mapped[int] = mapped_column(primary_key=True)

    customer_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False,
    )

    barber_id: Mapped[int] = mapped_column(
        ForeignKey("barbers.id"),
        nullable=False,
    )

    service_id: Mapped[int] = mapped_column(
        ForeignKey("services.id"),
        nullable=False,
    )

    start_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
    )

    end_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
    )

    price_at_booking: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
    )

    status: Mapped[BookingStatus] = mapped_column(
        Enum(BookingStatus, name="booking_status"),
        default=BookingStatus.CONFIRMED,
        nullable=False,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=__import__("sqlalchemy").func.now(),
        nullable=False,
    )

    customer: Mapped["User"] = relationship(
        back_populates="bookings",
        foreign_keys=[customer_id],
    )

    barber: Mapped["Barber"] = relationship(
        back_populates="bookings",
    )

    service: Mapped["Service"] = relationship(
        back_populates="bookings",
    )
