const ALLOWED_TYPES = new Set(["image/jpeg", "image/png"]);
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export function validateImageFile(file) {
  if (!file) {
    return "Image file is required.";
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return "Only JPG and PNG files are allowed.";
  }

  if (file.size > MAX_SIZE_BYTES) {
    return "File size must be smaller than 5MB.";
  }

  return null;
}