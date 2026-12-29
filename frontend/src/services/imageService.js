import axios from "axios";

const IMAGE_API = axios.create({
    baseURL: "http://127.0.0.1:8000",
});

// Get all uploaded images
export const getImages = async () => {
    const response = await IMAGE_API.get("/images");
    return response.data;
};

// Upload an image
export const uploadImage = async (displayName, file) => {
    const formData = new FormData();

    formData.append("display_name", displayName);
    formData.append("file", file);

    const response = await IMAGE_API.post("/images", formData);

    return response.data;
};

// Delete an image
export const deleteImage = async (imageId) => {
    const response = await IMAGE_API.delete(`/images/${imageId}`);
    return response.data;
};

// Build image viewing URL
export const getImageUrl = (imageId) => {
    return `http://127.0.0.1:8000/images/${imageId}`;
};

// Build image download URL
export const getImageDownloadUrl = (imageId) => {
    return `http://127.0.0.1:8000/images/${imageId}/download`;
};