
import { useEffect, useRef, useState } from "react";

import {
    getImages,
    uploadImage,
    deleteImage,
    getImageUrl,
    getImageDownloadUrl
} from "../services/imageService";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp"
];

function Images() {
    const [images, setImages] = useState([]);
    const [displayName, setDisplayName] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fileInputRef = useRef(null);

    // Load images from backend
    const loadImages = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getImages();

            setImages(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Unable to load images. Please check the backend."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let isMounted = true;

        const fetchImages = async () => {
            try {
                const data = await getImages();

                if (isMounted) {
                    setImages(Array.isArray(data) ? data : []);
                }
            } catch (err) {
                if (isMounted) {
                    setError(
                        err.response?.data?.detail ||
                        "Unable to load images. Please check the backend."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchImages();

        return () => {
            isMounted = false;
        };
    }, []);

    // Validate selected image
    const handleFileChange = (event) => {
        const file = event.target.files?.[0];

        setError("");
        setMessage("");

        if (!file) {
            setSelectedFile(null);
            return;
        }

        if (!ALLOWED_TYPES.includes(file.type)) {
            setError(
                "Only JPG, JPEG, PNG, GIF and WEBP images are allowed."
            );
            setSelectedFile(null);
            event.target.value = "";
            return;
        }

        if (file.size > MAX_FILE_SIZE) {
            setError("Image size must not exceed 5 MB.");
            setSelectedFile(null);
            event.target.value = "";
            return;
        }

        setSelectedFile(file);
    };

    // Upload image
    const handleUpload = async (event) => {
        event.preventDefault();

        setError("");
        setMessage("");

        if (!displayName.trim()) {
            setError("Please enter an image name.");
            return;
        }

        if (!selectedFile) {
            setError("Please select an image.");
            return;
        }

        try {
            setUploading(true);

            await uploadImage(displayName.trim(), selectedFile);

            setMessage("Image uploaded successfully!");

            setDisplayName("");
            setSelectedFile(null);

            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }

            await loadImages();
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Image upload failed. Please try again."
            );
        } finally {
            setUploading(false);
        }
    };

    // Delete image
    const handleDelete = async (image) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${image.display_name}"?`
        );

        if (!confirmed) {
            return;
        }

        setError("");
        setMessage("");

        try {
            await deleteImage(image.image_id);

            setImages((currentImages) =>
                currentImages.filter(
                    (item) => item.image_id !== image.image_id
                )
            );

            setMessage("Image deleted successfully.");
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Unable to delete this image."
            );
        }
    };

    // Format image size
    const formatFileSize = (bytes) => {
        if (!bytes) return "0 KB";

        if (bytes >= 1024 * 1024) {
            return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
        }

        return `${(bytes / 1024).toFixed(1)} KB`;
    };

    // Generate local preview URL
    const previewUrl = selectedFile
        ? URL.createObjectURL(selectedFile)
        : null;

    // Release preview URL when the component updates or unmounts
    useEffect(() => {
        if (!previewUrl) return;

        return () => {
            URL.revokeObjectURL(previewUrl);
        };
    }, [previewUrl]);

    return (
        <div className="employee-page images-page">

            {/* Page Heading */}
            <div className="images-heading">
                <div>
                    <h1>Images</h1>
                    <p>
                        Upload, view, download and manage images.
                    </p>
                </div>

                <div className="images-count">
                    {images.length}{" "}
                    {images.length === 1 ? "Image" : "Images"}
                </div>
            </div>

            {/* Upload Section */}
            <section className="image-upload-card">

                <div className="image-section-heading">
                    <h2>Image Upload</h2>
                    <p>
                        Select an image and provide a display name.
                    </p>
                </div>

                <form onSubmit={handleUpload}>

                    <div className="image-form-grid">

                        <div className="image-form-field">
                            <label htmlFor="imageName">
                                Image Name
                            </label>

                            <input
                                id="imageName"
                                type="text"
                                placeholder="Enter image name"
                                value={displayName}
                                onChange={(event) =>
                                    setDisplayName(event.target.value)
                                }
                                maxLength={100}
                            />
                        </div>

                        <div className="image-form-field">
                            <label htmlFor="imageFile">
                                Choose Image
                            </label>

                            <input
                                ref={fileInputRef}
                                id="imageFile"
                                type="file"
                                accept=".jpg,.jpeg,.png,.gif,.webp"
                                onChange={handleFileChange}
                            />

                            <small>
                                JPG, JPEG, PNG, GIF or WEBP.
                                Maximum size: 5 MB.
                            </small>
                        </div>

                    </div>

                    {/* Image Preview */}
                    {selectedFile && previewUrl && (
                        <div className="image-preview-container">
                            <p>Selected Image Preview</p>

                            <img
                                src={previewUrl}
                                alt="Selected preview"
                                className="image-preview"
                            />

                            <span>{selectedFile.name}</span>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="image-upload-button"
                        disabled={uploading}
                    >
                        {uploading ? "Uploading..." : "Upload Image"}
                    </button>

                </form>
            </section>

            {/* Feedback Messages */}
            {error && (
                <div className="image-message image-error">
                    {error}
                </div>
            )}

            {message && (
                <div className="image-message image-success">
                    {message}
                </div>
            )}

            {/* Image Gallery */}
            <section className="image-gallery-section">

                <div className="image-section-heading">
                    <h2>Image List</h2>
                    <p>
                        View and manage your uploaded images.
                    </p>
                </div>

                {loading ? (
                    <div className="image-empty-state">
                        Loading images...
                    </div>
                ) : images.length === 0 ? (
                    <div className="image-empty-state">
                        <h3>No images uploaded yet</h3>
                        <p>
                            Upload your first image using the form above.
                        </p>
                    </div>
                ) : (
                    <div className="image-gallery">

                        {images.map((image) => (
                            <article
                                className="image-card"
                                key={image.image_id}
                            >

                                <div className="image-card-preview">
                                    <img
                                        src={getImageUrl(image.image_id)}
                                        alt={image.display_name}
                                    />
                                </div>

                                <div className="image-card-details">

                                    <h3>{image.display_name}</h3>

                                    <p className="image-original-name">
                                        {image.original_name}
                                    </p>

                                    <div className="image-metadata">
                                        <span>
                                            {formatFileSize(image.size)}
                                        </span>

                                        <span>
                                            {image.content_type}
                                        </span>
                                    </div>

                                    <div className="image-card-actions">

                                        <a
                                            href={getImageDownloadUrl(image.image_id)}
                                            className="image-download-button"
                                        >
                                            Download
                                        </a>

                                        <button
                                            type="button"
                                            className="image-delete-button"
                                            onClick={() => handleDelete(image)}
                                        >
                                            Delete
                                        </button>

                                    </div>
                                </div>
                            </article>
                        ))}

                    </div>
                )}

            </section>
        </div>
    );
}

export default Images;
