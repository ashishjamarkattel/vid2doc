import os
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt

from .services.supabase_service import SupabaseService
from fastapi.security import OAuth2PasswordBearer
from app.config import get_settings

def get_supabase_service() -> SupabaseService:
    return SupabaseService()


settings = get_settings()
JWT_SECRET = settings.supabase_jwt_secret
JWT_ALGORITHM = "HS256"
JWT_AUDIENCE = "authenticated"

security = HTTPBearer()

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials
    try:
        payload = jwt.decode(
            token,
            JWT_SECRET,
            algorithms=[JWT_ALGORITHM],
            audience=JWT_AUDIENCE,
        )

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Invalid token: {str(e)}",
        )

    return {
        "id": payload.get("sub"),
        "email": payload.get("email"),
        "role": payload.get("role", "authenticated"),
        'full_name': payload.get("user_metadata", {}).get("name"),
        "raw": payload
    }
