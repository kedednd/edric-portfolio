export async function handleDownloadCv(cvUrl, onStatus) {
  try {
    const response = await fetch(cvUrl, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';

    if (!response.ok || contentType.includes('text/html')) {
      onStatus?.({
        type: 'info',
        message:
          'CV file placeholder: Add "Edric-Daugdaug-CV.pdf" inside the /public folder to enable direct PDF download.',
      });
      return;
    }

    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = 'Edric-Daugdaug-CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onStatus?.({
      type: 'success',
      message: 'CV download started.',
    });
  } catch {
    onStatus?.({
      type: 'info',
      message:
        'CV file placeholder: Add "Edric-Daugdaug-CV.pdf" inside the /public folder to enable download.',
    });
  }
}