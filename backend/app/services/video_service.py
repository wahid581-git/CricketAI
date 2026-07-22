import os
import uuid

from fastapi import UploadFile

from app.config import settings

os.makedirs(settings.upload_dir, exist_ok=True)

ACCEPTED_VIDEO_TYPES = {
    "video/mp4",
    "video/quicktime",
    "video/x-m4v",
}


async def save_upload(file: UploadFile) -> str:
    filename = f"{uuid.uuid4()}_{file.filename}"

    dest_path = os.path.join(
        settings.upload_dir,
        filename,
    )

    with open(dest_path, "wb") as out_file:
        out_file.write(await file.read())

    return dest_path
