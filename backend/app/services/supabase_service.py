from supabase import Client, create_client
from fastapi import HTTPException, status
from ..config import get_settings


class SupabaseService:
    def __init__(self, client: Client | None = None) -> None:
        settings = get_settings()
        self.client = client or create_client(
            settings.supabase_url,
            settings.supabase_key,
        )

    def signup(self, email: str, password: str, full_name: str | None = None) -> dict:
        response = self.client.auth.sign_up(
            {
                "email": email,
                "password": password,
                "options": {"data": {"full_name": full_name}},
            }
        )
        if response.user is None or response.session is None:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Unable to create user",
            )
        return {
            "user": {
                "id": response.user.id,
                "email": response.user.email,
                "full_name": response.user.user_metadata.get("full_name"),
            },
            "access_token": response.session.access_token,
            "refresh_token": response.session.refresh_token,
        }

    def login(self, email: str, password: str) -> dict:
        try:
            response = self.client.auth.sign_in_with_password(
                {"email": email, "password": password}
            )
        except Exception as exc:  # pragma: no cover - supabase raises generic exception
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
            ) from exc

        if response.user is None or response.session is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid credentials",
            )

        return {
            "user": {
                "id": response.user.id,
                "email": response.user.email,
                "full_name": response.user.user_metadata.get("full_name"),
            },
            "access_token": response.session.access_token,
            "refresh_token": response.session.refresh_token,
        }

    def get_user_from_token(self, token: str) -> dict:
        try:
            response = self.client.auth.get_user(token)
        except Exception as exc:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid access token",
            ) from exc

        if response.user is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found",
            )

        return {
            "id": response.user.id,
            "email": response.user.email,
            "full_name": response.user.user_metadata.get("full_name"),
        }

