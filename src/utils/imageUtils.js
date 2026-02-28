// Import images as assets for better handling
export const images = {
  home: '/backgrounds/home.jpg',
  couple: '/backgrounds/couple.jpg',
  single: '/backgrounds/single.jpg',
  'broke-up': '/backgrounds/broke-up.jpg',
  'finding-love': '/backgrounds/finding-love.jpg',
  loading: '/backgrounds/home.jpg'
}

// Get correct image path based on environment
export const getImagePath = (imageName) => {
  // Use local image paths for development
  return images[imageName] || images.home
}
