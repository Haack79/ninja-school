from fastapi import APIRouter, Response
from pydantic import BaseModel

import server.controllers.auth_controller as auth_controller
from server.services.auth_service import SESSION_DAYS

router = APIRouter()

COOKIE_NAME = "session_token"
COOKIE_MAX_AGE = SESSION_DAYS * 24 * 60 * 60


class SignupBody(BaseModel):
    username: str
    email: str
    password: str
    ninja_name: str


class SigninBody(BaseModel):
    username: str
    password: str


def _set_session_cookie(response: Response, token: str):
    response.set_cookie(
        key=COOKIE_NAME,
        value=token,
        httponly=True,
        samesite="lax",
        secure=False,
        path="/",
        max_age=COOKIE_MAX_AGE,
    )


@router.post("/auth/signup", status_code=201)
def signup(body: SignupBody):
    return auth_controller.signup(
        body.username,
        body.email,
        body.password,
        body.ninja_name,
    )


@router.post("/auth/signin")
def signin(body: SigninBody, response: Response):
    result = auth_controller.signin(body.username, body.password)
    _set_session_cookie(response, result["token"])
    return {"user": result["user"]}
