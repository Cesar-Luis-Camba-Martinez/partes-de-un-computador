<script>
    // Se espera a que el componente model-viewer esté definido antes de consultarlo
    customElements.whenDefined('model-viewer').then(() => {
      const viewer = document.querySelector('model-viewer');
      const progressBar = viewer.querySelector('.progress-bar');
      const updateBar = viewer.querySelector('.update-bar');

      viewer.addEventListener('progress', (event) => {
        const progress = event.detail.totalProgress;
        updateBar.style.width = `${Math.round(progress * 100)}%`;
        progressBar.classList.toggle('hide', progress >= 1);
      });
    });
  </script>
