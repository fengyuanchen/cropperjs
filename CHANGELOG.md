# Changelog

## 1.7.1 (Dec 27, 2026)

- Fit the mobile crop area to the viewport (#1312, #1313).

## 1.7.0 (Oct 7, 2026)

- Add the `Cropper.create` static method for creating a new `Cropper` instance without the `new` operator.
- Add the `zoomAroundCenter` option to zoom around the center of the cropper.
- Improve TypeScript declarations.
- Fix crop box creation after a diagonal drag begins with movement along only one axis (#1208).
- Add the `borderRadius` option for rounded crop boxes and canvases (#1207).
- Add the `cropBoxMoveMode` option to move and resize the crop box relative to the drag start point (#880).
- Add the `cropBoxResizeAroundCenter` option to resize the crop box around its center (#748).
- Fix squished images with EXIF rotation when `image-orientation: none` is set (#685).
- Add the `error` event when the target image fails to load (#674).
- Add the `beforeDraw` option to the `getCroppedCanvas` method for applying canvas filters or custom drawing before the cropped image is rendered (#652).
- End an active crop when the window loses focus, such as when releasing the mouse outside an iframe (#644).
- Fix crop box jumps when resizing past the opposite edge with minimum dimensions set (#637).
- Fix tiny negative offsets returned by `getData` due to floating-point errors (#373).

## 1.6.3 (Aug 23, 2026)

- Add `isFinite` check to prevent `NaN` in `getMaxZoomRatio` calculations.
- Add validation checks in event listener functions to prevent errors.
- Preserve hash in URL when adding timestamp.

## 1.6.2 (Apr 21, 2024)

- Disable touch callouts on iOS WebKit-based browsers (#1155).

## 1.6.1 (Sep 17, 2023)

- Fix an issue where some CSS styles were incompatible with old browsers.

## 1.6.0 (Aug 26, 2023)

- Add `rounded` option to the `getCroppedCanvas` method (#1047).

## 1.5.13 (Nov 20, 2022)

- Add `backface-visibility: hidden` to cropper image to avoid ghost lines when moving (#982).
- Remove useless `cropper-hide` class from cropper image.
- Check whether the parent node exists or not before removing the cropper container.

## 1.5.12 (Jun 12, 2021)

- Fix the cropper responsive when only the height was changed (#835).

## 1.5.11 (Feb 17, 2021)

- Fix TypeScript declarations compatibility (#799).

## 1.5.10 (Feb 12, 2021)

- Explicitly set the XMLHttpRequest request to be asynchronous (#682).
- Improve TypeScript declarations (#791).

## 1.5.9 (Sep 10, 2020)

- Fix the issue where users cannot zoom out on touch devices (#726).
- Add TypeScript declarations for the events.

## 1.5.8 (Sep 5, 2020)

- Fix the issue when the `minContainerWidth/Height` options are set to `0` (#683).
- Reset the initial canvas size when the `minCanvasWidth/Height` options is set (#725).
- Store the initial image data in the right place to avoid [side effects](https://github.com/fengyuanchen/jquery-cropper/issues/19).

## 1.5.7 (May 23, 2020)

- Improve container resizing (#636).
- Improve touch device detection (#614).

## 1.5.6 (Oct 4, 2019)

- Improve event type determining for iOS 13+ (#571).

## 1.5.5 (Aug 3, 2019)

- Clone the image's `crossOrigin` attribute always even though the `checkCrossOrigin` is set to `false` (#535).
- Improve browser environment detection (#554).

## 1.5.4 (Jul 20, 2019)

- Avoid removing the events of the original image.
- Avoid requesting any Data URLs by XMLHttpRequest for better performance (#526).
- Add an `alt` attribute to all internal images for better accessibility (#548).
- Transform `enum`s to `type`s from the definition files for TypeScript (#550).

## 1.5.3 (Jul 10, 2019)

- Compute the size of the image for all browsers that use WebKit as the layout engine in iOS devices, such as Safari and in-app browsers (#544).

## 1.5.2 (Jun 30, 2019)

- Always add a timestamp to the URL of a cross-origin image (#519).

## 1.5.1 (Mar 10, 2019)

- Revert the minimum container width from `300` to `200`.
- Revert the minimum container height from `150` to `100`.

## 1.5.0 (Mar 10, 2019)

- Add `passive: false` and `capture: true` to the wheel event for better performance.
- Improve touch event binding.
- Ignore the pointer events that were not triggered by the primary button.
- Fix typed array spreading error in IE or Safari 9.
- Fix the RegExp for the Safari browser detecting to ignore Chrome (#478).

## 1.4.3 (Oct 24, 2018)

- Ignore range error when the image does not have correct Exif information

## 1.4.2 (Oct 15, 2018)

- Read the Orientation value only when it is a JPEG image.
- Improve cropper instance storage to avoid side-effect (#394).
- Fix parameter error of `Object.assign` in iOS devices (#432).
- Improve the TypedArray loop for better performance (#435).

## 1.4.1 (Jul 15, 2018)

- Do not restrict the canvas position when it is not cropped.
- Fix the wrong crop box size in view modes 1 and 2 (#381).

## 1.4.0 (Jun 1, 2018)

- Add one new option: `initialAspectRatio`.
- Improve the smoothness of crop box resizing.

## 1.3.6 (May 20, 2018)

- Check the Orientation value only when both the `rotatable` and `scalable` options are set to `true`.
- If rounding causes the right or bottom border to increase by 1px, we should round the upper left corner and the size (#343).

## 1.3.5 (Apr 15, 2018)

- Ensure the cloned image loads completely before triggering the `ready` event to avoid side effects (#303).
- Add namespace to data attribute names (from `data-*` to `data-cropper-*`) to avoid side-effect (#319).

## 1.3.4 (Mar 31, 2018)

- Compute destination sizes with the image's aspect ratio when drawing an image (#326).

## 1.3.3 (Mar 18, 2018)

- Improve event binding.
- Add the missing `pivot` definition to the `zoomTo` method (#320)

## 1.3.2 (Mar 3, 2018)

- Fix the bug of cropping images that have Orientation values (#313).

## 1.3.1 (Feb 28, 2018)

- Add missing `width` and `height` definitions (#302).
- Fix incorrect behavior of `viewMode: 2` (#304).
- Fix the bug of multiple starts (#306).
- Remove the `browser` field from the `package.json` file (#307).

## 1.3.0 (Feb 25, 2018)

- Add type definition files for TypeScript.
- Enhance the `preview` option to support `Array` and `NodeList`.
- Fix incorrect cropped canvas sizes when providing the max/min sizes.

## 1.2.2 (Jan 3, 2018)

- Fix incorrect image natural sizes in iOS Safari (#279).

## 1.2.1 (Dec 17, 2017)

- Add `style` field to `package.json`.
- Fix size error when load SVG image (#256).

## 1.2.0 (Dec 17, 2017)

- Allow set the pivot of zoom (#144).
- Fix a rotation bug (#260).

## 1.1.3 (Oct 21, 2017)

- Fix a rendering bug when one of the `rotatable` and `scalable` options is disabled (#241).

## 1.1.2 (Oct 18, 2017)

- Normalize related decimal numbers when cropping an image with canvas.

## 1.1.1 (Oct 11, 2017)

- Support loading in a Node environment (#237).
- Fix a bug in event binding (#238).

## 1.1.0 (Oct 8, 2017)

- Add four new options to the `getCroppedCanvas` method: `minWidth`, `minHeight`, `maxWidth`, and `maxHeight`.
- Enhanced image scaling: the `scaleX` and `scaleY` values should only be `1` or `-1` before, but now they can be any numbers.
- Improved crop box resizing behavior in the northeast, northwest, southeast, and southwest directions. (#222).

## 1.0.0 (Sep 3, 2017)

- Fix the issue of zoom-out after clearing the crop box in view modes 1, 2, and 3 (#209).
- Improve crop box resizing behavior in the east, west, south, and north directions (#222).

## 1.0.0-rc.3 (Jul 7, 2017)

- Added two new options (`imageSmoothingEnabled` and `imageSmoothingQuality`) to `getCroppedCanvas` method.
- Fix a bug in RegExp usage (#195 by @arusakov).

## 1.0.0-rc.2 (May 30, 2017)

- Fixed the issue of canvas box initialization (#179).

## 1.0.0-rc.1 (Apr 30, 2017)

- Change the `main` field value from `dist/cropper.js` (UMD) to `dist/cropper.common.js` (CommonJS).
- Added `module` and `browser` fields to `package.json`.

## 1.0.0-rc (Mar 25, 2017)

- Fixed the bug of touch zoom (#161).
- Fixed the bug of window resize (#162).
- Improve the `toggleDragModeOnDblclick` option (only available when the `dragMode` option is set to `crop` or `move`)

## 1.0.0-beta.2 (Feb 25, 2017)

- Fixed the bug of rotating square image lead image shrink (#155).
- Improved RegExps for DataURL processing (#156).

## 1.0.0-beta.1 (Jan 21, 2017)

- Use CSS3 2D Transforms instead of `left` and `top` for better performance (#138).
- Set `withCredentials` attribute when read the image data by XMLHttpRequest (#141).

## 1.0.0-beta (Jan 1, 2017)

- Supports setting an element for preview (#113).
- Improved event handler for Pointer Events (#127).

## 1.0.0-alpha (Dec 4, 2016)

- Built JavaScript with Rollup.
- Build CSS with PostCSS.
- Fix a bug in auto-cropping when replacing the image (#83).

## 0.8.1 (Sep 3, 2016)

- Fixed the bug of cropping (#80).
- Fixed the bug of triggering the `ready` event twice when calling the `replace` method (#81).
- Fixed the bug of `getCroppedCanvas` when set `scalable` or `rotatable` to `false` (#82).

## 0.8.0 (Aug 18, 2016)

- Removed `build` event.
- Renamed `built` event to `ready`.
- Fixed the error of Orientation transform.
- Ported code to ECMAScript 6.

## 0.7.2 (Jun 8, 2016)

- Fix a bug when setting and getting `data-*` attributes.
- Fixed the calling order of `scale` and `rotate`.

## 0.7.1 (May 28, 2016)

- Improved the rotate and scale transform behavior.
- Improved the `getCroppedCanvas` method (returns the whole canvas if it is not cropped).
- Check the cross-origin setting when loading an image by XMLHTTPRequest.

## 0.7.0 (Mar 20, 2016)

- Supports 7 custom events: `build`, `built`, `cropstart`, `cropmove`, `cropend`, `crop`, and `zoom`.
- The original callback options become shortcuts to these events now.
- IE8 is no longer supported after adding these custom events.

## 0.6.0 (Feb 22, 2016)

- Added a new parameter to the `replace` method for applying filters.
- Improved the image initializing for Safari.
- Fixed incorrect size limitation of the crop box (#30).
- Fixed an incorrect cropped canvas when scaleX or scaleY is greater than 1.

## 0.5.6 (Jan 18, 2016)

- Fixed the undefined `crossOriginUrl` error when the `crossOrigin` property exists.
- Fixed the issue in the "destroy" method (#24).
- Optimized tests.

## 0.5.5 (Jan 1, 2016)

- Fixed a dimension bug in the "getCroppedCanvas" method.
- Added an example for cropping the round image.

## 0.5.4 (Dec 28, 2015)

- Supports zoom from the event triggering point.

## 0.5.3 (Dec 24, 2015)

- Limit wheel speed to prevent zooming too fast (#21).
- Improve the `setCropBoxData` method (#22).

## 0.5.2 (Dec 15, 2015)

- Fix event handlers

## 0.5.1 (Dec 12, 2015)

- Handle Data URL (avoid using XMLHttpRequest to open a Data URL).
- Handle ajax error when loading ArrayBuffer.
- Do not transform the image to base64 when the Orientation is `1`.
- Fix some typos.

## 0.5.0 (Dec 5, 2015)

- Added a new option: `checkOrientation`.
- Added a timestamp to the URL of the preview image.

## 0.4.0 (Dec 2, 2015)

- Added a new option: `restore`.
- Fixed #12: Added vendor prefixes to CSS `transform`.

## 0.3.3 (Nov 30, 2015)

- Floor the numerical parameters for `CanvasRenderingContext2D.drawImage`.

## 0.3.2 (Nov 18, 2015)

- Fixed #10: improve new crop box creating.

## 0.3.1 (Nov 11, 2015)

- Fixed #7: reset the `crossOrigin` when calling the `replace` method.

## 0.3.0 (Oct 28, 2015)

- Supports four view modes.
- Supports three drag modes.
- Makes the crop box's borders and handlers visible when overflowing.
- Added some examples.
- Fixed some issues.

### Options

- Added `viewMode`
- Added `dragMode`
- Renamed `touchDragZoom` to `zoomOnTouch`
- Renamed `mouseWheelZoom` to `zoomOnWheel`
- Renamed `doubleClickToggle` to `toggleDragModeOnDblclick`
- Renamed `checkImageOrigin` to `checkCrossOrigin`
- Removed `strict` (supported by `viewMode: 1`)
- Removed `dragCrop` (supported by `dragMode: 'crop'`)

## 0.2.1 (Oct 28, 2015)

- Fix the jQuery reference error in the `setCanvasData` method.
- Fix the typo on the `destroy` method.

## 0.2.0 (Oct 25, 2015)

- Added 5 new methods: `moveTo`, `zoomTo`, `rotateTo`, `scaleX` and `scaleY`.
- Improved 4 methods:  `move`, `zoom`, `rotate` and `getCanvasData`.
- Improved cropping.

## 0.1.1 (Oct 10, 2015)

- Improved canvas limitation.
- Improved crop box limitation.
- Improved preview for the cross-origin images.

## 0.1.0 (Sep 25, 2015)

- Supports touch (mobile).
- Supports zoom.
- Supports rotation.
- Supports scale (flip).
- Supports canvas.
- Supports multiple croppers.
- Cross-browser support.
- Supports 37 options: `aspectRatio`, `data`, `preview`, `strict`, `responsive`, `checkImageOrigin`, `modal`, `guides`, `center`, `highlight`, `background`, `autoCrop`, `autoCropArea`, `dragCrop`, `movable`, `rotatable`, `scalable`, `zoomable`, `mouseWheelZoom`, `wheelZoomRatio`, `touchDragZoom`, `cropBoxMovable`, `cropBoxResizable`, `doubleClickToggle`, `minCanvasWidth`, `minCanvasHeight`, `minCropBoxWidth`, `minCropBoxHeight`, `minContainerWidth`, `minContainerHeight`, `build`, `built`, `cropstart`, `cropmove`, `cropend`, `crop`, `zoom`.
- Support 22 methods: `crop`, `reset`, `clear`, `replace`, `enable`, `disable`, `destroy`, `move`, `zoom`, `rotate`, `scale`, `getData`, `setData`, `getContainerData`, `getImageData`, `getCanvasData`, `setCanvasData`, `getCropBoxData`, `setCropBoxData`, `getCroppedCanvas`, `setAspectRatio`, `setDragMode`.
