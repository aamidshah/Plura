// import { generateReactHelpers } from '@uploadthing/react';
// import { UploadButton, UploadDropzone, Uploader } from '@uploadthing/react';
// import type { OurFileRouter } from '../app/api/uploadthing/core';


// export const {
//     useUploadThing,
//     uploadFiles

// } = generateReactHelpers<OurFileRouter>();

// src/lib/uploadthing.ts
// src/lib/uploadthing.ts

import { UploadButton, UploadDropzone, Uploader } from "@uploadthing/react";
import { generateReactHelpers } from "@uploadthing/react/";

import type { OurFileRouter } from "@/app/api/uploadthing/core";

// Generate helper hooks based on your file router type
const { useUploadThing, uploadFiles } = generateReactHelpers<OurFileRouter>();

export {
  UploadButton,
  UploadDropzone,
  Uploader,
  useUploadThing,
  uploadFiles,
};

export type { OurFileRouter };

