from pathlib import Path
from uuid import uuid4
from datetime import datetime, timezone

from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from fastapi.responses import FileResponse

from app.database import database

router = APIRouter(prefix="/images", tags=["Images"])

# Store uploaded files separately from employee records.
UPLOAD_DIR = Path(__file__).resolve().parents[2] / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

images_collection = database["images"]

MAX_FILE_SIZE = 5 * 1024 * 1024  # 5 MB

ALLOWED_TYPES = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".gif": "image/gif",
    ".webp": "image/webp",
}


def is_valid_image(data: bytes, extension: str) -> bool:
    """Check the file signature instead of trusting its extension."""

    if extension in [".jpg", ".jpeg"]:
        return data.startswith(b"\xff\xd8\xff")

    if extension == ".png":
        return data.startswith(b"\x89PNG\r\n\x1a\n")

    if extension == ".gif":
        return data.startswith((b"GIF87a", b"GIF89a"))

    if extension == ".webp":
        return (
            len(data) >= 12
            and data.startswith(b"RIFF")
            and data[8:12] == b"WEBP"
        )

    return False


@router.post("")
async def upload_image(
    display_name: str = Form(...),
    file: UploadFile = File(...)
):
    display_name = display_name.strip()

    if not display_name:
        raise HTTPException(
            status_code=400,
            detail="Please enter an image name."
        )

    original_name = Path(file.filename or "image").name
    extension = Path(original_name).suffix.lower()

    if extension not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Only JPG, JPEG, PNG, GIF and WEBP images are allowed."
        )

    content = await file.read(MAX_FILE_SIZE + 1)

    if not content:
        raise HTTPException(
            status_code=400,
            detail="The uploaded file is empty."
        )

    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Image size must not exceed 5 MB."
        )

    if not is_valid_image(content, extension):
        raise HTTPException(
            status_code=400,
            detail="The uploaded file is not a valid image."
        )

    image_id = str(uuid4())
    stored_name = f"{image_id}{extension}"
    file_path = UPLOAD_DIR / stored_name

    try:
        file_path.write_bytes(content)

        image_record = {
            "image_id": image_id,
            "display_name": display_name,
            "original_name": original_name,
            "stored_name": stored_name,
            "content_type": ALLOWED_TYPES[extension],
            "size": len(content),
            "uploaded_at": datetime.now(timezone.utc).isoformat()
        }

        images_collection.insert_one(image_record.copy())

    except Exception:
        if file_path.exists():
            file_path.unlink()

        raise HTTPException(
            status_code=500,
            detail="Could not save the image."
        )

    return {
        "message": "Image uploaded successfully.",
        "image": {
            **image_record,
            "url": f"/images/{image_id}"
        }
    }


@router.get("")
def get_images():
    records = images_collection.find(
        {},
        {"_id": 0}
    ).sort("uploaded_at", -1)

    result = []

    for record in records:
        file_path = UPLOAD_DIR / record["stored_name"]

        if file_path.exists():
            result.append({
                **record,
                "url": f"/images/{record['image_id']}"
            })

    return result


@router.get("/{image_id}")
def view_image(image_id: str):
    record = images_collection.find_one(
        {"image_id": image_id},
        {"_id": 0}
    )

    if not record:
        raise HTTPException(
            status_code=404,
            detail="Image not found."
        )

    file_path = UPLOAD_DIR / record["stored_name"]

    if not file_path.exists():
        raise HTTPException(
            status_code=404,
            detail="Image file not found."
        )

    return FileResponse(
        path=file_path,
        media_type=record["content_type"]
    )


@router.get("/{image_id}/download")
def download_image(image_id: str):
    record = images_collection.find_one(
        {"image_id": image_id},
        {"_id": 0}
    )

    if not record:
        raise HTTPException(
            status_code=404,
            detail="Image not found."
        )

    file_path = UPLOAD_DIR / record["stored_name"]

    if not file_path.exists():
        raise HTTPException(
            status_code=404,
            detail="Image file not found."
        )

    return FileResponse(
        path=file_path,
        media_type=record["content_type"],
        filename=record["original_name"]
    )


@router.delete("/{image_id}")
def delete_image(image_id: str):
    record = images_collection.find_one(
        {"image_id": image_id}
    )

    if not record:
        raise HTTPException(
            status_code=404,
            detail="Image not found."
        )

    file_path = UPLOAD_DIR / record["stored_name"]

    if file_path.exists():
        file_path.unlink()

    images_collection.delete_one({"image_id": image_id})

    return {
        "message": "Image deleted successfully."
    }