//get the image path
export const getImagePath = (imageName) => {
    const place = imageName.toLowerCase();
    return `/src/assets/${place}.png`;
};