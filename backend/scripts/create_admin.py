
from getpass import getpass

from sqlalchemy import select

from app.core.security import hash_password
from app.db.session import SessionLocal
from app.models.user import User, UserRole


def main():
    phone = input("Admin phone: ").strip()
    full_name = input("Admin full name: ").strip()
    password = getpass("Admin password: ")

    if len(phone) < 10:
        print("Invalid phone number.")
        return

    if len(password) < 8:
        print("Password must contain at least 8 characters.")
        return

    db = SessionLocal()

    try:
        user = db.scalar(
            select(User).where(User.phone == phone)
        )

        if user:
            user.full_name = full_name
            user.role = UserRole.ADMIN
            user.password_hash = hash_password(password)
            print("Existing user promoted to admin.")
        else:
            user = User(
                full_name=full_name,
                phone=phone,
                password_hash=hash_password(password),
                role=UserRole.ADMIN,
            )
            db.add(user)
            print("Admin account created.")

        db.commit()

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()


if __name__ == "__main__":
    main()
