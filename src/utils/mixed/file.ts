export class fileUtil {
  static dataURLtoFile = (base64Data, filename) => {
    const mimetype = base64Data.split(';')[0].split(':')[1];
    const base64WithoutPrefix = base64Data?.split(',')[1];
    const binaryData = atob(base64WithoutPrefix);
    const arrayBuffer = new ArrayBuffer(binaryData.length);
    const uint8Array = new Uint8Array(arrayBuffer);
    for (let i = 0; i < binaryData.length; i++) {
      uint8Array[i] = binaryData.charCodeAt(i);
    }
    const blob = new Blob([uint8Array], { type: mimetype }); //or 'application/octet-stream'
    return new File([blob], filename, { type: blob.type });
  };
}
