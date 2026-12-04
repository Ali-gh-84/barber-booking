"""add booking overlap constraint

Revision ID: 3b068e8d97ef
Revises: 12443a4320a8
Create Date: 2026-12-04 14:35:48.776328

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '3b068e8d97ef'
down_revision: Union[str, Sequence[str], None] = '12443a4320a8'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute(
        "CREATE EXTENSION IF NOT EXISTS btree_gist"
    )

    op.execute("""
        ALTER TABLE bookings
        ADD CONSTRAINT booking_no_overlapping_active_time
        EXCLUDE USING gist (
            barber_id WITH =,
            tstzrange(start_at, end_at, '[)') WITH &&
        )
        WHERE (status IN ('PENDING', 'CONFIRMED'));
    """)


def downgrade() -> None:
    op.execute("""
        ALTER TABLE bookings
        DROP CONSTRAINT booking_no_overlapping_active_time;
    """)
