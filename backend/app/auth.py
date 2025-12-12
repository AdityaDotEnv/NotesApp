import time
import requests
from typing import Dict
from fastapi import HTTPException, Header
import jwt
from jwt import algorithms
from .config import JWKS_URL

_jwks = None
_jwks_fetched_at = 0
JWKS_CACHE_TTL = 60 * 60

def _fetch_jwks() -> Dict:
    global _jwks, _jwks_fetched_at
    now = time.time()
    if _jwks and now - _jwks_fetched_at < JWKS_CACHE_TTL:
        return _jwks
    resp = requests.get(JWKS_URL, timeout=5)
    resp.raise_for_status()
    _jwks = resp.json()
    _jwks_fetched_at = now
    return _jwks

def get_current_user(authorization: str = Header(None)) -> Dict:
    if not authorization:
        raise HTTPException(status_code=401, detail = "Missing Authorization Header")
    
    parts = authorization.split()
    if len(parts) != 2 or parts[0].lower() != "bearer":
        raise HTTPException(status_code=401, detail = "Invalid Authorization Header")
    
    token = parts[1]

    try:
        unverified_header = jwt.get_unverified_header(token)
        jwks = _fetch_jwks()
        key = next(k for k in jwks["keys"] if k["kid"] == unverified_header["kid"])

        public_key = algorithms.RSAAlgorithm.from_jwk(key)
        payload = jwt.decode(token, public_key, algorithms=["RS256"], options={"verify_aud": False})

        return payload
    
    except StopIteration:
        raise HTTPException(status_code=401, detail = "Invalid token: unknown kid")
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Invalid token: {e}")
    