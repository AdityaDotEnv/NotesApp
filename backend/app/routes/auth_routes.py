from fastapi import APIRouter, HTTPException
from ..config import SUPABASE_URL
import requests

router = APIRouter(prefix="/auth")

@router.post('/signup')
def signup(email: str, password: str):
    url = f"{SUPABASE_URL/auth/v1/signup}"
    resp = requests.post(url, json={"email": email, "password": password})
    if resp.status_code >= 400:
        raise HTTPException(status_code=resp.status_code, detail = resp.json())
    return resp.json()

@router.post('/login')
def login(email: str, password: str):
    url = f"{SUPABASE_URL}/auth/v1/token"
    resp = requests.post(url, data={"grant_type": "password", "email": email, "password": password})
    if resp.status_code >= 400:
        raise HTTPException(status_code=resp.status_code, detail=resp.json())
    return resp.json()

