import { saveMediaRecord } from './mediaService';

export interface UploadResult {
  url: string;
  publicId: string;
  secure_url?: string;
  public_id?: string;
  format: string;
  bytes: number;
}

export const uploadToCloudinary = (
  file: File,
  folder: string = 'magayatri-foundation/general',
  onProgress?: (progress: number) => void
): Promise<UploadResult> => {
  return new Promise((resolve, reject) => {
    // 1. File Validation
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg', 'image/svg+xml'];
    if (!allowedTypes.includes(file.type)) {
      reject(new Error('Invalid file format. Please upload JPG, PNG, WEBP or SVG images.'));
      return;
    }

    const maxSizeInBytes = 8 * 1024 * 1024; // 8MB limit
    if (file.size > maxSizeInBytes) {
      reject(new Error('File size exceeds 8MB limit. Please upload a smaller image.'));
      return;
    }

    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'kjksnwwl';
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'magayatri';

    const url = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);
    formData.append('folder', folder);

    const xhr = new XMLHttpRequest();
    xhr.open('POST', url, true);

    if (xhr.upload && onProgress) {
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          const percent = Math.round((e.loaded / e.total) * 100);
          onProgress(percent);
        }
      };
    }

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const response = JSON.parse(xhr.responseText);
          const secureUrl = response.secure_url || response.url;
          const publicId = response.public_id || '';
          const format = response.format || '';
          const bytes = response.bytes || 0;
          const width = response.width || 0;
          const height = response.height || 0;

          // Automatically record media asset into Firestore Media Library
          saveMediaRecord({
            secureUrl,
            cloudinaryPublicId: publicId,
            fileName: file.name,
            format,
            bytes,
            width,
            height,
            folder,
            category: folder.includes('hero')
              ? 'hero'
              : folder.includes('gallery')
              ? 'gallery'
              : folder.includes('team')
              ? 'team'
              : folder.includes('service')
              ? 'services'
              : folder.includes('event')
              ? 'events'
              : 'general',
          }).catch((err) => console.error('Auto-saving media record failed:', err));

          resolve({
            url: secureUrl,
            publicId,
            secure_url: secureUrl,
            public_id: publicId,
            format,
            bytes,
          });
        } catch (err) {
          reject(new Error('Failed to parse Cloudinary response.'));
        }
      } else {
        try {
          const errRes = JSON.parse(xhr.responseText);
          reject(new Error(errRes.error?.message || 'Cloudinary upload failed.'));
        } catch {
          reject(new Error(`Upload failed with status code ${xhr.status}.`));
        }
      }
    };

    xhr.onerror = () => {
      reject(new Error('Network error occurred during image upload to Cloudinary.'));
    };

    xhr.send(formData);
  });
};
