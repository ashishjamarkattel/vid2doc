from datetime import datetime
from pathlib import Path
from typing import List, Optional
from uuid import uuid4

from sqlalchemy import Column, DateTime, String, Text
from sqlalchemy.dialects.postgresql import JSONB
from app.database.database import Base

from ..models import Document, DocumentDescription, DocumentListDescription, DocumentStep


class DocumentRecord(Base):
    __tablename__ = "documents"

    id = Column(String, primary_key=True, default=lambda: str(uuid4()))
    owner_id = Column(String, nullable=False, index=True)
    title = Column(String, nullable=False)
    type = Column(String, nullable=False)
    file_path = Column(Text, nullable=False)
    file_name = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    steps = Column(JSONB, default=list)


class DocumentStore:
    """PostgreSQL-backed document storage."""

    def __init__(self, db) -> None:
        self.db = db

    def list_documents(self, owner_id: str) -> List[Document]:
        records = (
            self.db.query(DocumentRecord)
            .filter(DocumentRecord.owner_id == owner_id)
            .order_by(DocumentRecord.created_at.desc())
            .all()
        )

        return [self._to_document_description(record) for record in records]

    def get_document(self, doc_id: str, owner_id: str) -> Optional[Document]:
        record = (
            self.db.query(DocumentRecord)
            .filter(
                DocumentRecord.id == doc_id,
                DocumentRecord.owner_id == owner_id,
            )
            .first()
        )
        if not record:
            return None
        return self._to_document(record)

    def create_document(
        self,
        owner_id: str,
        title: str,
        file_path: Path,
        file_name: str,
        doc_type: str,
        steps: List[DocumentStep] | None = None,
    ) -> Document:
        record = DocumentRecord(
            owner_id=owner_id,
            title=title,
            type=doc_type,
            file_path=str(file_path),
            file_name=file_name,
            steps=[step.model_dump() for step in (steps or self._default_steps())],
        )
        self.db.add(record)
        self.db.commit()
        self.db.refresh(record)
        return self._to_document(record)

    @staticmethod
    def _to_document(record: DocumentRecord) -> Document:
        steps = record.steps or []
        parsed_steps = [DocumentStep(**step) for step in steps]
        return Document(
            id=record.id,
            owner_id=record.owner_id,
            title=record.title,
            type=record.type,
            file_path=record.file_path,
            file_name=record.file_name,
            created_at=record.created_at,
            steps=parsed_steps,
        )
    
    @staticmethod
    def _to_document_description(record: DocumentRecord) -> DocumentListDescription :
        
        return DocumentDescription(
            id=record.id,
            title=record.title,
            type=record.type,
            created_at=record.created_at,
        )

    @staticmethod
    def _default_steps() -> List[DocumentStep]:
        return [
            DocumentStep(
                id=1,
                title="Upload received",
                description="The recording has been ingested and queued for analysis.",
            ),
            DocumentStep(
                id=2,
                title="AI analysis pending",
                description="AI is extracting workflows and relevant screenshots.",
            ),
        ]

