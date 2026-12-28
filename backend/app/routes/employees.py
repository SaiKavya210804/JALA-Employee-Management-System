
import re
from uuid import uuid4
from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException, Query
from pymongo.errors import PyMongoError

from app.database import employees_collection
from app.models import EmployeeCreate, EmployeeUpdate

router = APIRouter()


def serialize_employee(employee):
    employee.pop("_id", None)
    return employee


# CREATE - Add a new employee
@router.post("/employees", status_code=201)
def create_employee(employee: EmployeeCreate):
    try:
        employee_data = employee.model_dump()

        employee_data["employee_id"] = str(uuid4())
        employee_data["created_at"] = datetime.now(timezone.utc)

        employees_collection.insert_one(employee_data)

        return {
            "message": "Employee created successfully",
            "employee_id": employee_data["employee_id"]
        }

    except PyMongoError:
        raise HTTPException(
            status_code=500,
            detail="Could not create employee"
        )


# READ - Get all employees or search employees
@router.get("/employees")
def get_employees(search: str = Query(default="")):
    try:
        query = {}

        if search.strip():
            search_pattern = re.escape(search.strip())
            query["$or"] = [
                {"first_name": {"$regex": search_pattern, "$options": "i"}},
                {"last_name": {"$regex": search_pattern, "$options": "i"}},
                {"email": {"$regex": search_pattern, "$options": "i"}},
                {"mobile_number": {"$regex": search_pattern, "$options": "i"}},
                {"employee_id": {"$regex": search_pattern, "$options": "i"}}
            ]

        employees = employees_collection.find(query)

        return [
            serialize_employee(employee)
            for employee in employees
        ]

    except PyMongoError:
        raise HTTPException(
            status_code=500,
            detail="Could not retrieve employees"
        )


# READ - Get one employee by ID
@router.get("/employees/{employee_id}")
def get_employee(employee_id: str):
    employee = employees_collection.find_one(
        {"employee_id": employee_id}
    )

    if not employee:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    return serialize_employee(employee)


# UPDATE - Edit an employee
@router.put("/employees/{employee_id}")
def update_employee(
    employee_id: str,
    employee: EmployeeUpdate
):
    employee_data = employee.model_dump()

    result = employees_collection.update_one(
        {"employee_id": employee_id},
        {"$set": employee_data}
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    return {
        "message": "Employee updated successfully"
    }


# DELETE - Remove an employee
@router.delete("/employees/{employee_id}")
def delete_employee(employee_id: str):
    result = employees_collection.delete_one(
        {"employee_id": employee_id}
    )

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    return {
        "message": "Employee deleted successfully"
    }
