
from sqlalchemy import ForeignKey, Time, Integer
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base


class WorkingHour(Base):
    __tablename__ = "working_hours"

    id: Mapped[int] = mapped_column(primary_key=True)

    barber_id: Mapped[int] = mapped_column(
        ForeignKey("barbers.id"),
        nullable=False,
    )

    day_of_week: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
    )

    start_time: Mapped[Time] = mapped_column(
        Time,
        nullable=False,
    )

    end_time: Mapped[Time] = mapped_column(
        Time,
        nullable=False,
    )

    barber: Mapped["Barber"] = relationship(
        back_populates="working_hours",
    )
