from pydantic import BaseModel, EmailStr, Field


class WaitlistIn(BaseModel):
    email: EmailStr
    brand_name: str | None = Field(default=None, max_length=200)
    source: str = Field(default="api", max_length=50)
