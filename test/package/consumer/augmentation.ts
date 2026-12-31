import type { GenericSlide, LabelRegistry, Slide } from "yet-another-react-lightbox-lite";

declare module "yet-another-react-lightbox-lite" {
  interface VideoSlide extends GenericSlide {
    type: "video";
    poster: string;
  }

  interface SlideTypes {
    video: VideoSlide;
  }

  interface LabelRegistry {
    Download?: string;
  }
}

export const slides: Slide[] = [{ src: "image.jpg" }, { type: "video", poster: "poster.jpg" }];

export const label: keyof LabelRegistry = "Download";

// @ts-expect-error - missing poster
export const missingPoster: Slide = { type: "video" };
