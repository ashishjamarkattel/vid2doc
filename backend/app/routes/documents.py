from pathlib import Path
from fastapi import APIRouter, Depends, File, UploadFile, HTTPException, status, Form, Request
from typing import Optional
import uuid
from ..models import Document, DocumentCreate, DocumentListDescription, DocumentListResponse,WalkthroughStep 

from ..dependencies import get_current_user
from ..services.document_store import DocumentStore
from ..config import get_settings
from ..database.database import get_db
from app.services.video_to_walkthrough import video_to_walkthrough
from app.data.dummy_walkthrough import dummy_walkthrough

router = APIRouter(prefix="/documents", tags=["documents"])


TEMP_DIR = Path("data")
TEMP_DIR.mkdir(exist_ok=True)
store = DocumentStore(db=next(get_db()))


@router.get("/", response_model=DocumentListDescription)
def list_documents( current_user: dict = Depends(get_current_user)) -> DocumentListDescription:
    documents = store.list_documents(current_user["id"])
    return DocumentListDescription(documents=documents)


@router.get("/{document_id}", response_model=Document)
def get_document(document_id: str, current_user: dict = Depends(get_current_user)) -> Document:
    document = store.get_document(document_id, current_user["id"])
    if not document:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Document not found")
    return document


@router.post("/upload", response_model=Document, status_code=status.HTTP_201_CREATED)
async def upload_document(
    file: UploadFile = File(...),
    current_user: dict = Depends(get_current_user),
) -> dict:
    ##allow only video files
    if not file.content_type.startswith("video/"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Only video files are allowed")
    
    
    ## read the file content
    file_content = await file.read()
    print(f"Received file: {file.filename}, size: {len(file_content)} bytes")
    ## save the file to a temporary location

    video_id = str(uuid.uuid4())
    video_path = TEMP_DIR / f"{video_id}.mp4"
    with open(video_path, "wb") as f:
        f.write(await file.read())
    print(f"Saved video to {video_path}")
    ## process the video to generate walkthrough
    try:
        # result = video_to_walkthrough(video_path)
        result = dummy_walkthrough
        walkthrough_steps = [WalkthroughStep(**step) for step in result["steps"]]
        document = store.create_document(
            owner_id=current_user["id"],
            title=result["title"],
            doc_type=result["doc_type"],
            file_path=str(video_path),
            file_name=file.filename,
            steps=walkthrough_steps
        )
        return document
    except Exception as e:
        print(f"Error processing video: {e}")
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Error processing video")


 
    
    