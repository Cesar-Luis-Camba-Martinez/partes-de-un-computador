// Se espera a que el componente model-viewer esté definido antes de consultarlo
customElements.whenDefined('model-viewer').then(() => {
  const viewer = document.querySelector('model-viewer');
  const progressBar = viewer.querySelector('.progress-bar');
  const updateBar = viewer.querySelector('.update-bar');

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
    info.style.display = 'block';
  });

  // Panel de información
  const info = document.createElement('div');
  info.style.cssText = 'position:fixed;bottom:16px;left:16px;right:16px;max-width:360px;background:#1f2937;color:#f9fafb;padding:12px 16px;border-radius:10px;border:1px solid #374151;font-size:14px;display:none;z-index:20;';
  document.body.appendChild(info);

  // Al tocar un punto, enfocar la parte y mostrar su nombre
  document.querySelectorAll('.Hotspot').forEach((hotspot) => {
    hotspot.addEventListener('click', () => {
      viewer.cameraTarget = hotspot.dataset.position;
      info.textContent = hotspot.querySelector('.HotspotAnnotation').textContent;
      info.style.display = 'block';
    });
  });

  // Botón para restablecer la vista inicial
  const resetBtn = document.createElement('button');
  resetBtn.textContent = 'Restablecer vista';
  resetBtn.style.cssText = 'position:fixed;top:12px;right:12px;z-index:20;padding:8px 12px;border:0;border-radius:8px;background:#38bdf8;color:#111827;font-weight:700;cursor:pointer;';
  resetBtn.addEventListener('click', () => {
    viewer.cameraTarget = 'auto auto auto';
    viewer.cameraOrbit = 'auto auto auto';
    info.style.display = 'none';
  });
  document.body.appendChild(resetBtn);
});
