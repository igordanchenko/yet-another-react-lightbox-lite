import Lightbox, {
  IconButton,
  type IconButtonProps,
  type LightboxProps,
  type LightboxRef,
  type RenderSlideProps,
  type Slide,
  type SlideImage,
  type Slots,
  useController,
  useZoom,
} from "yet-another-react-lightbox-lite";

/** `any` accepts everything, so a type that degrades to it would go unnoticed. */
type NotAny<T> = 0 extends 1 & T ? never : true;

export const typesResolved: [
  NotAny<IconButtonProps>,
  NotAny<LightboxProps>,
  NotAny<LightboxRef>,
  NotAny<RenderSlideProps>,
  NotAny<Slide>,
  NotAny<SlideImage>,
  NotAny<Slots>,
] = [true, true, true, true, true, true, true];

export const valuesResolved: [
  NotAny<typeof Lightbox>,
  NotAny<typeof IconButton>,
  NotAny<typeof useController>,
  NotAny<typeof useZoom>,
  NotAny<ReturnType<typeof useController>>,
  NotAny<ReturnType<typeof useZoom>>,
] = [true, true, true, true, true, true];

const slides: SlideImage[] = [{ src: "image.jpg", width: 3, height: 2 }];

function setIndex(index: number | undefined) {
  return index;
}

function ZoomInButton() {
  const { zoom, changeZoom } = useZoom();
  return <IconButton label="Zoom in" icon="svg" onClick={() => changeZoom(zoom * 2)} />;
}

export const valid = [
  <Lightbox key={1} slides={slides} index={undefined} setIndex={setIndex} />,
  <Lightbox
    key={2}
    slides={slides}
    index={0}
    setIndex={setIndex}
    toolbar={{ buttons: [<ZoomInButton key="zoom-in" />] }}
    slots={{ portal: { style: { "--yarll__backdrop_color": "black" } } }}
  />,
];

// @ts-expect-error - missing slides
export const missingSlides = <Lightbox index={0} setIndex={setIndex} />;

// @ts-expect-error - missing icon
export const missingIcon = <IconButton label="Custom" />;

// @ts-expect-error - unknown slide type
export const unknownSlideType: Slide = { type: "unknown", src: "image.jpg" };
