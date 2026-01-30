from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..services import ticket_service
from ..schemas.ticket import TicketCreate, TicketResponse, TicketUpdate

router = APIRouter(prefix="/api/v1/tickets", tags=["tickets"])

@router.get("/", response_model=List[TicketResponse])
def read_tickets(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    return ticket_service.get_tickets(db, skip=skip, limit=limit)

@router.post("/", response_model=TicketResponse)
def create_ticket(ticket: TicketCreate, db: Session = Depends(get_db)):
    return ticket_service.create_ticket(db, ticket)

@router.patch("/{ticket_id}", response_model=TicketResponse)
def update_ticket(ticket_id: int, ticket: TicketUpdate, db: Session = Depends(get_db)):
    db_ticket = ticket_service.update_ticket(db, ticket_id, ticket)
    if not db_ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
    return db_ticket

@router.delete("/{ticket_id}")
def delete_ticket(ticket_id: int, db: Session = Depends(get_db)):
    if not ticket_service.delete_ticket(db, ticket_id):
        raise HTTPException(status_code=404, detail="Ticket not found")
    return {"message": "Ticket deleted"}