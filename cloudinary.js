"use strict";

/*
 * L'ÉTERNEL STORE
 * CLOUDINARY BROWSER UPLOAD SERVICE
 *
 * This module uses an unsigned, restricted Cloudinary upload preset.
 * Never place the Cloudinary API secret in browser code.
 */
(function initializeLEternelCloudinary() {
    const config = Object.freeze({
        cloudName: "lgmssscm",
        uploadPreset: "leternel_products",
        uploadEndpoint: "https://api.cloudinary.com/v1_1/lgmssscm/image/upload"
    });

    function uploadImage(file, options) {
        const settings = options || {};

        if (!file) {
            return Promise.reject(
                new Error("Choose an image to upload.")
            );
        }

        if (
            ["image/jpeg", "image/png", "image/webp"].indexOf(
                file.type
            ) === -1
        ) {
            return Promise.reject(
                new Error("Only JPEG, PNG, and WebP images are accepted.")
            );
        }

        if (file.size > 8 * 1024 * 1024) {
            return Promise.reject(
                new Error("The image must be smaller than 8 MB.")
            );
        }

        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", config.uploadPreset);

        return new Promise(function (resolve, reject) {
            const request = new XMLHttpRequest();
            request.open("POST", config.uploadEndpoint, true);
            request.timeout = 120000;

            request.upload.addEventListener("progress", function (event) {
                if (
                    event.lengthComputable &&
                    typeof settings.onProgress === "function"
                ) {
                    settings.onProgress(
                        Math.round((event.loaded / event.total) * 100)
                    );
                }
            });

            request.addEventListener("load", function () {
                let response = {};

                try {
                    response = JSON.parse(request.responseText || "{}");
                } catch (error) {
                    reject(
                        new Error("Cloudinary returned an unreadable response.")
                    );
                    return;
                }

                if (request.status < 200 || request.status >= 300) {
                    reject(
                        new Error(
                            response.error && response.error.message
                                ? response.error.message
                                : "Cloudinary image upload failed. Please try again."
                        )
                    );
                    return;
                }

                if (!response.secure_url || !response.public_id) {
                    reject(
                        new Error("Cloudinary did not return a valid image URL.")
                    );
                    return;
                }

                resolve({
                    secureUrl: response.secure_url,
                    publicId: response.public_id,
                    assetId: response.asset_id || "",
                    bytes: Number(response.bytes) || file.size,
                    format: response.format || ""
                });
            });

            request.addEventListener("error", function () {
                reject(
                    new Error(
                        "Network error while uploading to Cloudinary. Check your connection and try again."
                    )
                );
            });

            request.addEventListener("timeout", function () {
                reject(
                    new Error(
                        "The image upload took too long. Please try again."
                    )
                );
            });

            request.addEventListener("abort", function () {
                reject(new Error("The image upload was cancelled."));
            });

            request.send(formData);
        });
    }

    window.LEternelCloudinary = Object.freeze({
        uploadImage: uploadImage,
        config: config
    });

    console.info(
        "[Cloudinary] Product image uploads are configured for:",
        config.cloudName
    );
})();
