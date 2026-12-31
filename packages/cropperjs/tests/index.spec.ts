import {
  CROPPER_CANVAS,
} from '@cropper/utils';
import {
  CropperCanvas,
  CropperImage,
  CropperSelection,
} from '@cropper/elements';
import { Cropper, createCropper } from '../src';

describe('Cropper', () => {
  describe('element', () => {
    it('should support `HTMLImageElement`', () => {
      expect(() => {
        new Cropper(document.createElement('img'));
      }).not.toThrow();
    });

    it('should not support other elements', () => {
      expect(() => {
        new Cropper(document.createElement('div') as HTMLImageElement);
      }).toThrow();
    });

    it('should not support elements with similar tag names', () => {
      expect(() => {
        new Cropper(document.createElement('imgfoo') as HTMLImageElement);
      }).toThrow();
    });
  });

  describe('options', () => {
    describe('container', () => {
      it('should be `undefined` by default', () => {
        const image = new Image();
        const cropper = new Cropper(image);

        expect(cropper.options.container).toBeUndefined();
      });

      it('should be the parent element if it exists by default', () => {
        const container = document.createElement('div');
        const image = new Image();

        container.appendChild(image);
        document.body.appendChild(container);

        const cropper = new Cropper(image);

        expect(cropper.options.container).toBeUndefined();
        expect(cropper.container).toBe(container);
      });

      it('should be the document body if the parent element does not exist by default', () => {
        const image = new Image();
        const cropper = new Cropper(image);

        expect(cropper.options.container).toBeUndefined();
        expect(document.body.contains(document.querySelector(CROPPER_CANVAS))).toBeTruthy();
      });

      it('should use the given element', () => {
        const container = document.createElement('div');
        const image = new Image();

        container.appendChild(image);
        document.body.appendChild(container);

        const cropper = new Cropper(image, {
          container,
        });

        expect(cropper.options.container).toBe(container);
        expect(cropper.container).toBe(container);
      });

      it('should append to a separate container when the image has a next sibling', () => {
        const source = document.createElement('div');
        const target = document.createElement('div');
        const image = new Image();
        const sibling = document.createTextNode('\n');

        source.appendChild(image);
        source.appendChild(sibling);
        document.body.appendChild(source);
        document.body.appendChild(target);

        const cropper = new Cropper(image, {
          container: target,
        });

        expect(image.style.display).toBe('none');
        expect(target.contains(cropper.getCropperCanvas())).toBe(true);
        document.body.removeChild(source);
        document.body.removeChild(target);
      });

      it('should insert after the image in its parent and append to a separate container selector', () => {
        const source = document.createElement('div');
        const target = document.createElement('div');
        const image = new Image();
        const sibling = document.createElement('span');

        target.id = 'target';
        source.appendChild(image);
        source.appendChild(sibling);
        document.body.appendChild(source);
        document.body.appendChild(target);

        const parentCropper = new Cropper(image);
        const parentCanvas = parentCropper.getCropperCanvas();

        expect(image.nextSibling).toBe(parentCanvas);
        expect(parentCanvas?.nextSibling).toBe(sibling);
        parentCropper.destroy();

        const explicitParentCropper = new Cropper(image, {
          container: source,
        });
        const explicitParentCanvas = explicitParentCropper.getCropperCanvas();

        expect(image.nextSibling).toBe(explicitParentCanvas);
        expect(explicitParentCanvas?.nextSibling).toBe(sibling);
        explicitParentCropper.destroy();

        const separateCropper = new Cropper(image, {
          container: '#target',
        });

        expect(image.style.display).toBe('none');
        expect(target.contains(separateCropper.getCropperCanvas())).toBe(true);
        document.body.removeChild(source);
        document.body.removeChild(target);
      });
    });

    describe('template', () => {
      it('should be defined by default', () => {
        const image = new Image();
        const cropper = new Cropper(image);

        expect(cropper.options.template).toBeDefined();
      });

      it('should use the given template', () => {
        const template = '<cropper-canvas id="cropperCanvas"><cropper-image></cropper-image></cropper-canvas>';
        const image = new Image();
        const cropper = new Cropper(image, {
          template,
        });

        expect(cropper.options.template).toBe(template);
        expect(document.querySelector('#cropperCanvas')).toBeTruthy();
      });
    });
  });

  describe('methods', () => {
    describe('getCropperCanvas', () => {
      it('should return the cropper canvas element', () => {
        const image = new Image();
        const cropper = new Cropper(image);

        expect(cropper.getCropperCanvas()).toBeInstanceOf(CropperCanvas);
      });
    });

    describe('getCropperImage', () => {
      it('should return the cropper image element', () => {
        const image = new Image();
        const cropper = new Cropper(image);

        expect(cropper.getCropperImage()).toBeInstanceOf(CropperImage);
      });
    });

    describe('getCropperSelection', () => {
      it('should return the cropper selection element', () => {
        const image = new Image();
        const cropper = new Cropper(image);

        expect(cropper.getCropperSelection()).toBeInstanceOf(CropperSelection);
      });
    });

    describe('getCropperSelections', () => {
      it('should return all the cropper selection elements', () => {
        const container = document.createElement('div');
        const image = new Image();

        container.appendChild(image);
        document.body.appendChild(container);

        const cropper = new Cropper(image, {
          container,
        });
        const selections = cropper.getCropperSelections();

        expect(selections).toHaveLength(1);

        if (selections) {
          expect(selections[0]).toBeInstanceOf(CropperSelection);
        }
      });
    });

    describe('destroy', () => {
      it('should destroy the cropper instance', () => {
        const container = document.createElement('div');
        const image = new Image();

        container.appendChild(image);
        document.body.appendChild(container);

        const cropper = new Cropper(image, {
          container,
        });

        cropper.destroy();
        expect(image.style.display).toBe('');
        expect(container.childElementCount).toBe(1);
      });
    });
  });

  describe('functions', () => {
    describe('createCropper', () => {
      it('should create a new Cropper instance', () => {
        const image = new Image();
        const cropper = createCropper(image);

        expect(cropper).toBeInstanceOf(Cropper);
        expect(cropper.element).toBe(image);
      });

      it('should support passing options', () => {
        const container = document.createElement('div');
        const image = new Image();

        container.appendChild(image);
        document.body.appendChild(container);

        const cropper = createCropper(image, {
          container,
        });

        expect(cropper).toBeInstanceOf(Cropper);
        expect(cropper.options.container).toBe(container);
        expect(cropper.container).toBe(container);
      });

      it('should not support invalid elements', () => {
        expect(() => {
          createCropper(document.createElement('div') as HTMLImageElement);
        }).toThrow();
      });
    });
  });
});
