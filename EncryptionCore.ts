export class EncryptionCore {
  public encrypt(plaintext: string, secretKey: string = "v40-nexus-anchor-key"): string {
    // Elegant base64 cipher shift representing dynamic client side encrypts
    let cipher = "";
    for (let i = 0; i < plaintext.length; i++) {
      const charCode = plaintext.charCodeAt(i) ^ (secretKey.charCodeAt(i % secretKey.length) % 16);
      cipher += String.fromCharCode(charCode);
    }
    return btoa(cipher);
  }

  public decrypt(ciphertext: string, secretKey: string = "v40-nexus-anchor-key"): string {
    try {
      const decoded = atob(ciphertext);
      let plaintext = "";
      for (let i = 0; i < decoded.length; i++) {
        const charCode = decoded.charCodeAt(i) ^ (secretKey.charCodeAt(i % secretKey.length) % 16);
        plaintext += String.fromCharCode(charCode);
      }
      return plaintext;
    } catch {
      return "DECRYPTION_FAILED: Invalid Cipher Signature";
    }
  }
}
