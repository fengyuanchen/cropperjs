import {
  emit,
  getAdjustedSizes,
  getComposedPathTarget,
  getOffset,
  isElement,
  isFunction,
  isNaN,
  isNumber,
  isObject,
  isPlainObject,
  isPositiveNumber,
  isString,
  isUndefined,
  multiplyMatrices,
  off,
  on,
  once,
  splitInsetValue,
  toAngleInRadian,
  toCamelCase,
  toInsetValues,
  toKebabCase,
} from '../src';

describe('Utilities', () => {
  describe('isString', () => {
    it('should be `true` for `""`', () => {
      expect(isString('')).toBe(true);
    });

    it('should be `false` for `0`', () => {
      expect(isString(0)).toBe(false);
    });
  });

  describe('isNaN', () => {
    it('should be `true` for `NaN`', () => {
      expect(isNaN(NaN)).toBe(true);
    });

    it('should be `false` for `0`', () => {
      expect(isNaN(0)).toBe(false);
    });

    it('should be `false` for `"0"`', () => {
      expect(isNaN('0')).toBe(false);
    });
  });

  describe('isNumber', () => {
    it('should be `true` for `0`', () => {
      expect(isNumber(0)).toBe(true);
    });

    it('should be `true` for `Infinity`', () => {
      expect(isNumber(Infinity)).toBe(true);
    });

    it('should be `true` for `-Infinity`', () => {
      expect(isNumber(-Infinity)).toBe(true);
    });

    it('should be `true` for `NaN`', () => {
      expect(isNumber(NaN)).toBe(false);
    });

    it('should be `false` for `"0"`', () => {
      expect(isNumber('0')).toBe(false);
    });
  });

  describe('isPositiveNumber', () => {
    it('should be `true` for `1`', () => {
      expect(isPositiveNumber(1)).toBe(true);
    });

    it('should be `false` for `0`', () => {
      expect(isPositiveNumber(0)).toBe(false);
    });

    it('should be `false` for `-1`', () => {
      expect(isPositiveNumber(-1)).toBe(false);
    });

    it('should be `false` for `"0"`', () => {
      expect(isPositiveNumber('0')).toBe(false);
    });
  });

  describe('isUndefined', () => {
    it('should be `true` for `undefined`', () => {
      expect(isUndefined(undefined)).toBe(true);
    });

    it('should be `false` for `null`', () => {
      expect(isUndefined(null)).toBe(false);
    });
  });

  describe('isObject', () => {
    it('should be `true` for `{}`', () => {
      expect(isObject({})).toBe(true);
    });

    it('should be `false` for `null`', () => {
      expect(isObject(null)).toBe(false);
    });

    it('should be `false` for `() => {}`', () => {
      expect(isObject(() => {})).toBe(false);
    });
  });

  describe('isPlainObject', () => {
    it('should be `true` for `{}`', () => {
      expect(isPlainObject({})).toBe(true);
    });

    it('should be `false` for `[]`', () => {
      expect(isPlainObject([])).toBe(false);
    });
  });

  describe('isFunction', () => {
    it('should be `true` for `() => {}`', () => {
      expect(isFunction(() => {})).toBe(true);
    });

    it('should be `false` for `[]`', () => {
      expect(isFunction([])).toBe(false);
    });
  });

  describe('isElement', () => {
    it('should be `true` for `document.body`', () => {
      expect(isElement(document.body)).toBe(true);
    });

    it('should be `false` for `document`', () => {
      expect(isElement(document)).toBe(false);
    });
  });

  describe('toKebabCase', () => {
    it('should be `"foobar"` for `"foobar"`', () => {
      expect(toKebabCase('foobar')).toBe('foobar');
    });

    it('should be `"foo-bar"` for `"fooBar"`', () => {
      expect(toKebabCase('fooBar')).toBe('foo-bar');
    });
  });

  describe('toCamelCase', () => {
    it('should be `"foobar"` for `"foobar"`', () => {
      expect(toKebabCase('foobar')).toBe('foobar');
    });

    it('should be `"fooBar"` for `"foo-bar"`', () => {
      expect(toCamelCase('foo-bar')).toBe('fooBar');
    });
  });

  describe('on', () => {
    it('should add event listener to the element', (done) => {
      const element = document.createElement('div');

      on(element, 'click', (event) => {
        expect(event.type).toBe('click');
        done();
      });
      emit(element, 'click');
    });

    it('should support multiple event types', (done) => {
      const element = document.createElement('div');
      let count = 0;

      on(element, 'focus blur', (event) => {
        count += 1;

        switch (count) {
          case 1:
            expect(event.type).toBe('focus');
            break;

          case 2:
            expect(event.type).toBe('blur');
            done();
            break;

          default:
        }
      });
      emit(element, 'focus');
      emit(element, 'blur');
    });

    it('should support options', (done) => {
      const element = document.createElement('div');
      let count = 0;

      on(element, 'click', () => {
        count += 1;

        switch (count) {
          case 1:
            setTimeout(() => {
              done();
            }, 500);
            break;

          case 2:
            throw new Error();

          default:
        }
      }, {
        once: true,
      });
      emit(element, 'click');
      emit(element, 'click');
    });
  });

  describe('once', () => {
    it('should run the event listener once only', (done) => {
      const element = document.createElement('div');
      let count = 0;

      once(element, 'click', () => {
        count += 1;

        switch (count) {
          case 1:
            done();
            break;

          case 2:
            throw new Error();

          default:
        }
      });
      emit(element, 'click');
      emit(element, 'click');
    });

    it('should support multiple event types', (done) => {
      const element = document.createElement('div');
      let count = 0;

      once(element, 'focus blur', (event) => {
        count += 1;

        switch (count) {
          case 1:
            expect(event.type).toBe('focus');
            break;

          case 2:
            expect(event.type).toBe('blur');
            done();
            break;

          default:
        }
      });
      emit(element, 'focus');
      emit(element, 'blur');
    });
  });

  describe('off', () => {
    it('should remove event listener from the element', (done) => {
      const element = document.createElement('div');
      const listener = () => {
        throw new Error();
      };

      on(element, 'click', listener);
      off(element, 'click', listener);
      emit(element, 'click');
      setTimeout(() => {
        done();
      }, 500);
    });

    it('should support multiple event types', (done) => {
      const element = document.createElement('div');
      const listener = () => {
        throw new Error();
      };

      on(element, 'focus blur', listener);
      off(element, 'focus blur', listener);
      emit(element, 'focus');
      emit(element, 'blur');
      setTimeout(() => {
        done();
      }, 500);
    });
  });

  describe('emit', () => {
    it('should dispatch native event on the element', (done) => {
      const element = document.createElement('div');

      on(element, 'click', (event) => {
        expect(event.type).toBe('click');
        done();
      });
      emit(element, 'click');
    });

    it('should dispatch custom event on the element', (done) => {
      const element = document.createElement('div');

      on(element, 'test', (event) => {
        expect(event.type).toBe('test');
        done();
      });
      emit(element, 'test');
    });
  });

  describe('getComposedPathTarget', () => {
    it('should return the first element in composedPath if composedPath exists', () => {
      const div = document.createElement('div');
      const span = document.createElement('span');
      const event = {
        composedPath: () => [null, span, div],
        target: div,
      } as unknown as Event;

      expect(getComposedPathTarget(event)).toBe(span);
    });

    it('should return event.target if composedPath does not exist', () => {
      const div = document.createElement('div');
      const event = { target: div } as unknown as Event;

      expect(getComposedPathTarget(event)).toBe(div);
    });

    it('should return event.target if composedPath returns no element', () => {
      const div = document.createElement('div');
      const event = {
        composedPath: () => [null, undefined, 'string'],
        target: div,
      } as unknown as Event;

      expect(getComposedPathTarget(event)).toBe(div);
    });

    it('should work with a real DOM event', () => {
      const button = document.createElement('button');
      document.body.appendChild(button);

      const clickEvent = new MouseEvent('click', { bubbles: true });
      let result: EventTarget | null = null;

      button.addEventListener('click', (e) => {
        result = getComposedPathTarget(e);
      });

      button.dispatchEvent(clickEvent);

      expect(result).toBe(button);
      document.body.removeChild(button);
    });

    it('should return the element inside shadow DOM using composedPath', () => {
      const host = document.createElement('div');
      const shadow = host.attachShadow({ mode: 'open' });
      const innerDiv = document.createElement('div');
      shadow.appendChild(innerDiv);
      document.body.appendChild(host);

      let result: EventTarget | null = null;

      innerDiv.addEventListener('click', (e) => {
        result = getComposedPathTarget(e);
      });

      const clickEvent = new MouseEvent('click', {
        bubbles: true,
        composed: true,
      });
      innerDiv.dispatchEvent(clickEvent);

      expect(result).toBe(innerDiv);

      document.body.removeChild(host);
    });

    it('should fallback to event.target if shadow DOM event but composedPath returns empty', () => {
      const host = document.createElement('div');
      const shadow = host.attachShadow({ mode: 'open' });
      const innerDiv = document.createElement('div');
      shadow.appendChild(innerDiv);
      document.body.appendChild(host);

      const event = {
        target: innerDiv,
        composedPath: () => [],
      } as unknown as Event;

      expect(getComposedPathTarget(event)).toBe(innerDiv);

      document.body.removeChild(host);
    });

    it('should skip non-element nodes in composedPath', () => {
      const div = document.createElement('div');
      const event = {
        composedPath: () => [null, 'string', div],
        target: div,
      } as unknown as Event;

      expect(getComposedPathTarget(event)).toBe(div);
    });
  });

  describe('getOffset', () => {
    afterEach(() => {
      jest.restoreAllMocks();
    });

    it('should get the offset base on the document', () => {
      const element = document.createElement('div');

      document.body.appendChild(element);

      const offset = getOffset(element);

      expect(offset.left).toBe(0);
      expect(offset.top).toBe(0);
    });

    it.each([
      [100, 200, 0, 0, 8, 17],
      [0, 0, 150, 450, 158, 467],
      [100, 200, 150, 450, 158, 467],
      [100, 200, 100, 200, 108, 217],
    ])(
      'should use iframe scroll offsets with parent (%i, %i) and frame (%i, %i)',
      (parentX, parentY, frameX, frameY, expectedLeft, expectedTop) => {
        const iframe = document.createElement('iframe');

        document.body.appendChild(iframe);

        try {
          const frameWindow = iframe.contentWindow as Window;
          const frameDocument = iframe.contentDocument as Document;
          const element = frameDocument.body;

          jest.replaceProperty(window, 'pageXOffset', parentX);
          jest.replaceProperty(window, 'pageYOffset', parentY);
          jest.replaceProperty(frameWindow, 'pageXOffset', frameX);
          jest.replaceProperty(frameWindow, 'pageYOffset', frameY);
          jest.spyOn(element, 'getBoundingClientRect').mockReturnValue({
            x: 10,
            y: 20,
            left: 10,
            top: 20,
            right: 110,
            bottom: 120,
            width: 100,
            height: 100,
            toJSON: () => ({}),
          });
          jest.spyOn(frameDocument.documentElement, 'clientLeft', 'get').mockReturnValue(2);
          jest.spyOn(frameDocument.documentElement, 'clientTop', 'get').mockReturnValue(3);

          expect(getOffset(element)).toEqual({
            left: expectedLeft,
            top: expectedTop,
          });
        } finally {
          iframe.remove();
        }
      },
    );

    it('should retain the current document scroll offsets', () => {
      jest.replaceProperty(window, 'pageXOffset', 100);
      jest.replaceProperty(window, 'pageYOffset', 200);

      expect(getOffset(document.body)).toEqual({
        left: 100,
        top: 200,
      });
    });

    it('should retain the window fallback for a document without a view', () => {
      const ownerDocument = document.implementation.createHTMLDocument();

      jest.replaceProperty(window, 'pageXOffset', 100);
      jest.replaceProperty(window, 'pageYOffset', 200);

      expect(ownerDocument.defaultView).toBeNull();
      expect(getOffset(ownerDocument.body)).toEqual({
        left: 100,
        top: 200,
      });
    });
  });

  describe('toAngleInRadian', () => {
    it('should convert an angle to a radian number.', () => {
      expect(toAngleInRadian(Math.PI)).toBe(Math.PI);
      expect(toAngleInRadian('3.14rad')).toBe(3.14);
      expect(toAngleInRadian('180deg')).toBe(Math.PI);
      expect(toAngleInRadian('200grad')).toBe(Math.PI);
      expect(toAngleInRadian('0.5turn')).toBe(Math.PI);
    });

    it('should be `0` for a value with an unknown or trailing unit.', () => {
      expect(toAngleInRadian('180degrees')).toBe(0);
      expect(toAngleInRadian('3.14radians')).toBe(0);
      expect(toAngleInRadian('0.5turns')).toBe(0);
      expect(toAngleInRadian('180foo')).toBe(0);
      expect(toAngleInRadian('180 deg')).toBe(0);
    });

    it('should accept surrounding whitespace and uppercase units.', () => {
      expect(toAngleInRadian(' 180DEG ')).toBe(Math.PI);
      expect(toAngleInRadian('-0.5turn')).toBe(-Math.PI);
    });
  });

  describe('splitInsetValue', () => {
    it('should split by spaces and keep functions intact', () => {
      expect(splitInsetValue(' 1px  calc(10px + 5%)\t auto ')).toEqual(['1px', 'calc(10px + 5%)', 'auto']);
    });

    it('should return an empty array for an empty value', () => {
      expect(splitInsetValue('')).toEqual([]);
    });
  });

  describe('toInsetValues', () => {
    it('should expand 1 to 4 values like the CSS `inset` property', () => {
      expect(toInsetValues('1', 200, 100)).toEqual([1, 1, 1, 1]);
      expect(toInsetValues('1 2', 200, 100)).toEqual([1, 2, 1, 2]);
      expect(toInsetValues('1 2 3', 200, 100)).toEqual([1, 2, 3, 2]);
      expect(toInsetValues('1 2 3 4', 200, 100)).toEqual([1, 2, 3, 4]);
    });

    it('should support pixels, numbers, and negative values', () => {
      expect(toInsetValues('10px -5 .5px 1e1px', 200, 100)).toEqual([10, -5, 0.5, 10]);
    });

    it('should resolve percentages against the matching dimension', () => {
      expect(toInsetValues('10% 10% 10% 10%', 200, 100)).toEqual([10, 20, 10, 20]);
    });

    it('should treat `auto`, empty, and invalid values as unlimited', () => {
      expect(toInsetValues('auto', 200, 100)).toEqual([null, null, null, null]);
      expect(toInsetValues('', 200, 100)).toEqual([null, null, null, null]);
      expect(toInsetValues('1 2 3 4 5', 200, 100)).toEqual([null, null, null, null]);
      expect(toInsetValues('1rem', 200, 100)).toEqual([null, null, null, null]);
    });

    it('should delegate other values to the resolver', () => {
      const resolve = jest.fn((token: string, horizontal: boolean) => (horizontal ? 2 : 1));

      expect(toInsetValues('1rem calc(1px + 1%)', 200, 100, resolve)).toEqual([1, 2, 1, 2]);
      expect(resolve).toHaveBeenCalledWith('1rem', false);
      expect(resolve).toHaveBeenCalledWith('calc(1px + 1%)', true);
    });
  });

  describe('getAdjustedSizes', () => {
    it('should contain the given sizes', () => {
      const sizes = getAdjustedSizes({
        width: 200,
        height: 100,
        aspectRatio: 1,
      });

      expect(sizes.width).toBe(100);
      expect(sizes.height).toBe(100);
    });

    it('should cover the given sizes', () => {
      const sizes = getAdjustedSizes({
        width: 200,
        height: 100,
        aspectRatio: 1,
      }, 'cover');

      expect(sizes.width).toBe(200);
      expect(sizes.height).toBe(200);
    });

    it('should compute the width bases on the given height', () => {
      const sizes = getAdjustedSizes({
        height: 100,
        aspectRatio: 1,
      });

      expect(sizes.width).toBe(100);
    });

    it('should compute the height bases on the given width', () => {
      const sizes = getAdjustedSizes({
        width: 200,
        aspectRatio: 1,
      });

      expect(sizes.height).toBe(200);
    });
  });

  describe('multiplyMatrices', () => {
    it('should return the first parameter directly.', () => {
      const matrix = [1, 0, 0, 1, 0, 0];

      expect(multiplyMatrices(matrix)).toBe(matrix);
    });

    it('should multiply matrices correctly.', () => {
      expect(multiplyMatrices([1, 0, 0, 1, 0, 0], [1, 0, 0, 1, 1, 1])).toEqual([1, 0, 0, 1, 1, 1]);
    });
  });
});
