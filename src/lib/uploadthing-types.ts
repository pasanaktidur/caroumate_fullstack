// Type definitions for UploadThing file router
export type OurFileRouter = {
  imageUploader: {
    input: void;
    output: { url: string };
  };
  videoUploader: {
    input: void;
    output: { url: string };
  };
  carouselAssets: {
    input: void;
    output: { url: string };
  };
};
