export class ExportManager {
  exportBlob(code: string, mode: 'react' | 'html' | 'android'): void {
    if (typeof document === 'undefined') return;
    const element = document.createElement("a");
    const file = new Blob([code], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    const ext = mode === 'react' ? 'tsx' : mode === 'html' ? 'html' : 'xml';
    element.download = `JSJGeneratorComponent.${ext}`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  }
}
