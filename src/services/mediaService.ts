import { collection, doc, getDocs, setDoc, deleteDoc, query, orderBy } from 'firebase/firestore';
import { db } from './firebase';
import { MediaItem } from '../types';

const MEDIA_COLLECTION = 'media';

/**
 * Extracts a clean filename and folder from a Cloudinary or general image URL.
 */
export const parseMediaMetadataFromUrl = (url: string) => {
  if (!url) return { fileName: 'Image', folder: 'general', publicId: '' };

  try {
    const parsedUrl = new URL(url);
    const pathname = parsedUrl.pathname;
    const parts = pathname.split('/');
    const fullFileName = parts[parts.length - 1] || 'image';
    const fileNameWithoutExt = fullFileName.replace(/\.[^/.]+$/, '');

    // Extract Cloudinary publicId if applicable
    let publicId = '';
    const uploadIdx = parts.indexOf('upload');
    if (uploadIdx !== -1 && uploadIdx + 2 < parts.length) {
      // skip upload and version string if present (v1234567)
      let startIndex = uploadIdx + 1;
      if (parts[startIndex] && /^v\d+$/.test(parts[startIndex])) {
        startIndex += 1;
      }
      publicId = parts.slice(startIndex).join('/').replace(/\.[^/.]+$/, '');
    } else {
      publicId = fileNameWithoutExt;
    }

    const folder = publicId.includes('/') ? publicId.split('/')[0] : 'general';

    return {
      fileName: fileNameWithoutExt,
      folder,
      publicId: publicId || fileNameWithoutExt,
    };
  } catch {
    return { fileName: 'Image', folder: 'general', publicId: '' };
  }
};

/**
 * Save or update a Media metadata record in Firestore.
 */
export const saveMediaRecord = async (data: Partial<MediaItem>): Promise<MediaItem> => {
  if (!data.secureUrl) {
    throw new Error('secureUrl is required to save media record.');
  }

  const { fileName: defaultName, folder: defaultFolder, publicId: defaultPublicId } = parseMediaMetadataFromUrl(
    data.secureUrl
  );

  // Generate deterministic ID from url or publicId
  const sanitizedId = (data.cloudinaryPublicId || defaultPublicId || data.secureUrl)
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 100);

  const docId = `med_${sanitizedId}`;

  const mediaRecord: MediaItem = {
    id: docId,
    secureUrl: data.secureUrl,
    cloudinaryPublicId: data.cloudinaryPublicId || defaultPublicId || '',
    fileName: data.fileName || defaultName,
    format: data.format || (data.secureUrl.split('.').pop() || 'jpg').toLowerCase(),
    bytes: data.bytes || 0,
    width: data.width || 0,
    height: data.height || 0,
    folder: data.folder || defaultFolder,
    category: data.category || 'general',
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    uploadedBy: data.uploadedBy || 'Admin',
  };

  await setDoc(doc(db, MEDIA_COLLECTION, docId), mediaRecord, { merge: true });
  return mediaRecord;
};

/**
 * Fetch all media items from Firestore media collection.
 */
export const fetchMediaRecords = async (): Promise<MediaItem[]> => {
  try {
    const q = query(collection(db, MEDIA_COLLECTION), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    const items: MediaItem[] = [];

    snapshot.forEach((docSnap) => {
      items.push({ id: docSnap.id, ...docSnap.data() } as MediaItem);
    });

    return items;
  } catch (err) {
    console.error('Error fetching media records from Firestore:', err);
    // Fallback without ordering if index is missing
    const snapshot = await getDocs(collection(db, MEDIA_COLLECTION));
    const items: MediaItem[] = [];
    snapshot.forEach((docSnap) => {
      items.push({ id: docSnap.id, ...docSnap.data() } as MediaItem);
    });
    return items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  }
};

/**
 * Delete a media item record from Firestore.
 */
export const deleteMediaRecord = async (id: string): Promise<void> => {
  await deleteDoc(doc(db, MEDIA_COLLECTION, id));
};

/**
 * Scan published CMS collections and sync any existing Cloudinary image URLs into Media Library.
 */
export const syncExistingMediaFromCMS = async (): Promise<number> => {
  const collectionsToScan = [
    'hero_slides',
    'gallery',
    'about_cms',
    'services_cms',
    'events_cms',
    'team_cms',
    'branding_settings',
    'certificates',
    'testimonials',
    'donation_config',
  ];

  const foundUrls = new Set<string>();

  const extractUrls = (obj: any) => {
    if (!obj || typeof obj !== 'object') return;
    for (const key in obj) {
      const val = obj[key];
      if (typeof val === 'string' && (val.startsWith('http://') || val.startsWith('https://'))) {
        if (val.includes('cloudinary.com') || val.match(/\.(jpeg|jpg|png|webp|gif|svg)$/i)) {
          foundUrls.add(val);
        }
      } else if (Array.isArray(val)) {
        val.forEach((item) => extractUrls(item));
      } else if (typeof val === 'object') {
        extractUrls(val);
      }
    }
  };

  for (const colName of collectionsToScan) {
    try {
      const snap = await getDocs(collection(db, colName));
      snap.forEach((docSnap) => {
        extractUrls(docSnap.data());
      });
    } catch {
      // Ignore if collection doesn't exist
    }
  }

  let addedCount = 0;
  for (const url of Array.from(foundUrls)) {
    try {
      const category = url.includes('hero')
        ? 'hero'
        : url.includes('gallery')
        ? 'gallery'
        : url.includes('team')
        ? 'team'
        : url.includes('service')
        ? 'services'
        : url.includes('event')
        ? 'events'
        : url.includes('logo') || url.includes('favicon')
        ? 'branding'
        : 'general';

      await saveMediaRecord({
        secureUrl: url,
        category,
      });
      addedCount++;
    } catch (err) {
      console.error('Error syncing media URL:', url, err);
    }
  }

  return addedCount;
};
