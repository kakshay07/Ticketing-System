from app.database import SessionLocal
from app.models.ticket import Ticket

def seed():
    db = SessionLocal()
    for i in range(10):
        db.add(Ticket(title=f"Sample Ticket {i}", description=f"Description for ticket {i}", status="Open"))
    db.commit()
    print("Database seeded!")

if __name__ == "__main__":
    seed()