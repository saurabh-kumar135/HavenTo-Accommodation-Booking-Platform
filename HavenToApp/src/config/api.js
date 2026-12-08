// API configuration for HavenToApp
// Primary: AWS EC2 backend (via HTTPS Vercel proxy)
export const LOCAL_URL = 'http://localhost:3009';
export const CLOUD_URL = 'https://havento1.vercel.app';
export const API_URL = CLOUD_URL;

export const getImageUrl = (imagePath) => {
  if (!imagePath) return null;
  if (imagePath.startsWith('http')) return imagePath;
  const base = API_URL || CLOUD_URL;
  if (imagePath.startsWith('uploads/')) return `${base}/${imagePath}`;
  return `${base}/uploads/${imagePath}`;
};
