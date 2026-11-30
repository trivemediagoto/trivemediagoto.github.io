(() => {
  const simulator = document.querySelector('#necklace-simulator');
  if (!simulator) return;

  const image = simulator.querySelector('[data-necklace-image]');
  const selection = simulator.querySelector('[data-necklace-selection]');
  const controls = simulator.querySelector('[data-necklace-controls]');
  const imageBase = simulator.dataset.necklaceImageBase;

  function updatePreview() {
    const setting = controls.querySelector('[name="necklace-setting"]:checked');
    const chain = controls.querySelector('[name="necklace-chain"]:checked');
    const nextImage = `${imageBase}${setting.value}-${chain.value}.webp`;
    if (image.src !== nextImage) image.src = nextImage;

    const nextSelection = `${setting.dataset.label} × ${chain.dataset.label}`;
    if (selection.textContent !== nextSelection) selection.textContent = nextSelection;
  }

  controls.addEventListener('change', updatePreview);
  updatePreview();
  controls.hidden = false;
})();
