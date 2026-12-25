// Se espera a que el componente model-viewer esté definido antes de consultarlo
customElements.whenDefined('model-viewer').then(() => {
  const viewer = document.querySelector('model-viewer');
  const progressBar = viewer.querySelector('.progress-bar');
  const updateBar = viewer.querySelector('.update-bar');
  const info = document.getElementById('info-panel');
  const resetBtn = document.getElementById('reset-view');

  // Barra de progreso de carga
  viewer.addEventListener('progress', (event) => {
    const progress = event.detail.totalProgress;
    updateBar.style.width = `${Math.round(progress * 100)}%`;
    progressBar.classList.toggle('hide', progress >= 1);
  });

  // Mensaje si el modelo no se puede cargar
  viewer.addEventListener('error', () => {
    progressBar.classList.add('hide');
    info.textContent = 'No se pudo cargar el modelo 3D. Revisa que computer.glb esté en la misma carpeta y que la página se abra desde un servidor local.';
    info.hidden = false;
  });

  // Al tocar un punto: enfocar la parte y mostrar su nombre y descripción
  document.querySelectorAll('.Hotspot').forEach((hotspot) => {
    hotspot.addEventListener('click', () => {
      viewer.cameraTarget = hotspot.dataset.position;

      const title = document.createElement('strong');
      title.textContent = hotspot.querySelector('.HotspotAnnotation').textContent;

      const description = document.createElement('p');
      description.textContent = hotspot.dataset.description;
      description.style.margin = '6px 0 0';

      info.replaceChildren(title, description);
      info.hidden = false;
    });
  });

  // Restablecer la vista inicial y ocultar el panel
  resetBtn.addEventListener('click', () => {
    viewer.cameraTarget = 'auto auto auto';
    viewer.cameraOrbit = 'auto auto auto';
    info.hidden = true;
  });
});
