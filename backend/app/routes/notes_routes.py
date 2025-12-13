from fastapi import APIRouter, Depends, HTTPException
from ..auth import get_current_user
from ..database import supabase
from ..schemas import NoteCreate, NoteUpdate

router = APIRouter(prefix="/notes", redirect_slashes=False)

@router.get('/')
def list_notes(user: dict = Depends(get_current_user)):
    user_id: user.get('sub')
    res = supabase.table('notes').select('*').eq('user_id', user_id).order('created_at', desc=True).execute()
    if res.status_code not in (200,):
        raise HTTPException(status_code=500, detail=res.error)
    return res.data

@router.post('/')
def create_note(note: NoteCreate, user: dict = Depends(get_current_user)):
    payload = {
        'user_id': user.get('sub'),
        'title': note.title,
        'content': note.content
    }
    res = supabase.table('notes').insert(payload).select('*').execute()
    if res.status_code not in (200,201):
        raise HTTPException(status_code=500, details=res.error)
    return res.data[0]

@router.get('/{note_id}')
def get_note(note_id: str, user: dict = Depends(get_current_user)):
    res = supabase.table('notes').select('*').eq('id', note_id).eq('user_id', user.get('sub')).execute()
    if res.data:
        return res.data[0]
    raise HTTPException(status_code=404, detail='Note not found')

@router.put('/{note_id}')
def update_note(note_id: str, note: NoteUpdate, user: dict = Depends(get_current_user)):
    updates = {k: v for k, v in note.dict().items() if v is not None}
    res = supabase.table('notes').update(updates).eq('id', note_id).eq('user_id', user.get('sub')).select('*').execute()
    if res.data:
        return res.data[0]
    raise HTTPException(status_code=404, detail='Note not found or not yours')

@router.delete('/{note_id}')
def delete_note(note_id: str, user: dict = Depends(get_current_user)):
    res = supabase.table('notes').delete().eq("user_id", user.get('sub')).execute()
    if res.status_code == 200:
        return {'deleted': True}
    raise HTTPException(status_code=404, detail='Note not found or not yours')
