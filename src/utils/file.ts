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

  static validateTypeFile = (files, allowedTypes: string[]) => {
    let valid = true;
    if (files) {
      const fileArr = Array.from(files);
      fileArr.forEach((file: any) => {
        const type = file.name.split('.').pop();
        if (!allowedTypes.includes(type)) {
          valid = false;
        }
      });
    }
    return valid;
  };
}
