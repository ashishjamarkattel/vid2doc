from fastapi import APIRouter, Depends

from ..models import AuthRequest, AuthResponse, SignupRequest, User
from ..services.supabase_service import SupabaseService
from ..dependencies import get_current_user, get_supabase_service

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/signup", response_model=AuthResponse)
def signup(
    payload: SignupRequest,
    service: SupabaseService = Depends(get_supabase_service),
) -> AuthResponse:
    result = service.signup(payload.email, payload.password, payload.full_name)
    return AuthResponse(
        access_token=result["access_token"],
        refresh_token=result["refresh_token"],
        user=User(**result["user"]),
    )


@router.post("/login", response_model=AuthResponse)
def login(
    payload: AuthRequest,
    service: SupabaseService = Depends(get_supabase_service),
) -> AuthResponse:
    result = service.login(payload.email, payload.password)
    return AuthResponse(
        access_token=result["access_token"],
        refresh_token=result["refresh_token"],
        user=User(**result["user"]),
    )


@router.get("/me", response_model=User)
def me(current_user: dict = Depends(get_current_user)) -> User:
    return User(**current_user)

