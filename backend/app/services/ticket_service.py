from sqlalchemy.orm import Session
from ..models.ticket import Ticket
from ..schemas.ticket import TicketCreate, TicketUpdate

def get_tickets(db: Session, skip: int = 0, limit: int = 10):
    """Fetch a list of tickets with pagination."""
    return db.query(Ticket).offset(skip).limit(limit).all()

def create_ticket(db: Session, ticket: TicketCreate):
    """Create a new ticket in the database."""
    db_ticket = Ticket(
        title=ticket.title,
        description=ticket.description,
        status=ticket.status
    )
    db.add(db_ticket)
    db.commit()
    db.refresh(db_ticket)
    return db_ticket

def update_ticket(db: Session, ticket_id: int, ticket_data: TicketUpdate):
    """Update an existing ticket's details or status."""
    db_ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()
    if not db_ticket:
        return None
    
    # Update only the fields provided in the request
    update_data = ticket_data.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_ticket, key, value)
    
    db.commit()
    db.refresh(db_ticket)
    return db_ticket

def delete_ticket(db: Session, ticket_id: int):
    """Remove a ticket from the database."""
    db_ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()
    if not db_ticket:
        return False
    
    db.delete(db_ticket)
    db.commit()
    return True