async function loadMetadata() {
    try {
        const response = await fetch('download/app.json');
        if (!response.ok) throw new Error('Não foi possível carregar os metadados.');
        
        const data = await response.json();
        const apkUrl = data.apkUrl || data.apk;
        
        // Update DOM elements
        const versionEl = document.getElementById('app-version');
        const downloadLink = document.getElementById('main-download-link');

        if (versionEl) versionEl.innerText = data.version;
        
        if (downloadLink && apkUrl) {
            downloadLink.href = apkUrl;
        }

        // Apply to any other download buttons if needed
        // If we want to directly point the primary button to the APK as well
        const primaryBtn = document.querySelector('.btn-primary');
        if (primaryBtn && apkUrl) {
            primaryBtn.href = apkUrl;
        }

    } catch (error) {
        console.error('Erro ao carregar metadados:', error);
    }
}

document.addEventListener('DOMContentLoaded', loadMetadata);
