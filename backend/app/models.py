
from pydantic import BaseModel, Field
from typing import Literal


class EmployeeCreate(BaseModel):
    first_name: str = Field(..., min_length=1, max_length=50)
    last_name: str = Field(..., min_length=1, max_length=50)
    email: str = Field(
        ...,
        pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$"
    )
    mobile_number: str = Field(..., min_length=7, max_length=20)
    date_of_birth: str
    gender: Literal["Male", "Female"]
    address: str
    country: str
    city: str = ""
    other_city: bool = False
    skills: list[str] = Field(default_factory=list)


class EmployeeUpdate(EmployeeCreate):
    pass
