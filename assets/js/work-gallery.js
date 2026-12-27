document.querySelectorAll('.work__gallery img').forEach((image) => {
  const fitImage = () => {
    if (image.naturalHeight > 0) {
      image.style.flexGrow = image.naturalWidth / image.naturalHeight;
    }
  };

  image.addEventListener('load', fitImage);
  fitImage();
});
