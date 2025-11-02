const { createUploadthing } = require("uploadthing/server");

const f = createUploadthing();

// Define file router with different endpoints
const uploadRouter = {
  // Image uploader - accepts images up to 4MB
  imageUploader: f({
    image: { maxFileSize: "4MB", maxFileCount: 1 },
  }).onUploadComplete(async ({ metadata, file }) => {
    console.log("Image upload complete:", file.url);
    return { url: file.url };
  }),

  // Video uploader - accepts videos up to 16MB
  videoUploader: f({
    video: { maxFileSize: "16MB", maxFileCount: 1 },
  }).onUploadComplete(async ({ metadata, file }) => {
    console.log("Video upload complete:", file.url);
    return { url: file.url };
  }),

  // Media uploader - accepts both images and videos
  mediaUploader: f({
    image: { maxFileSize: "4MB", maxFileCount: 5 },
    video: { maxFileSize: "16MB", maxFileCount: 2 },
  }).onUploadComplete(async ({ metadata, file }) => {
    console.log("Media upload complete:", file.url);
    return { url: file.url };
  }),

  // Carousel assets uploader - for carousel backgrounds
  carouselAssets: f({
    image: { maxFileSize: "8MB", maxFileCount: 10 },
    video: { maxFileSize: "32MB", maxFileCount: 5 },
  }).onUploadComplete(async ({ metadata, file }) => {
    console.log("Carousel asset upload complete:", file.url);
    return { url: file.url };
  }),
};

module.exports = { uploadRouter };
