
from uuid import uuid4
from datetime import datetime, timezone

from app.database import employees_collection

employees = employees_collection.find({
    "employee_id": {"$exists": False}
})

updated = 0

for employee in employees:
    employees_collection.update_one(
        {"_id": employee["_id"]},
        {
            "$set": {
                "employee_id": str(uuid4()),
                "created_at": datetime.now(timezone.utc)
            }
        }
    )
    updated += 1

# Ensure every employee ID is unique
employees_collection.create_index(
    "employee_id",
    unique=True
)

print(f"Successfully updated {updated} employees.")
print("Unique employee ID index created.")
