
from sqlalchemy import ForeignKey, String, Text, Boolean
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base


class Barber(Base):
    __tablename__ = "barbers"

    id: Mapped[int] = mapped_column(primary_key=True)

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        unique=True,
        nullable=False,
    )

    bio: Mapped[str | None] = mapped_column(Text)

    is_active: Mapped[bool] = mapped_column(
        Boolean,
        default=True,
        nullable=False,
    )

    user: Mapped["User"] = relationship(
        back_populates="barber_profile",
    )

    bookings: Mapped[list["Booking"]] = relationship(
        back_populates="barber",
    )

    working_hours: Mapped[list["WorkingHour"]] = relationship(
        back_populates="barber",
        cascade="all, delete-orphan",
    )

    days_off: Mapped[list["DayOff"]] = relationship(
        back_populates="barber",
        cascade="all, delete-orphan",
    )
