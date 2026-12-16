describe('Cropper', () => {
  it('should be a class (function)', () => {
    expect(Cropper).to.be.a('function');
  });

  it('should throw error when the first argument is not an element', () => {
    expect(() => {
      new Cropper(document);
    }).to.throw('The first argument is required and must be an <img> or <canvas> element.');
  });

  it('should remove the temporary sizing image before building', (done) => {
    const image = window.createImage();
    let sizingImageIsAttached;

    class TrackingCropper extends Cropper {
      build() {
        sizingImageIsAttached = document.body.contains(this.sizingImage);
        super.build();
      }
    }

    const cropper = new TrackingCropper(image, {
      ready() {
        const { naturalWidth, naturalHeight } = cropper.getImageData();

        cropper.destroy();
        image.parentNode.remove();
        expect(sizingImageIsAttached).to.equal(false);
        expect(naturalWidth).to.equal(image.naturalWidth);
        expect(naturalHeight).to.equal(image.naturalHeight);
        done();
      },
    });
  });
});
