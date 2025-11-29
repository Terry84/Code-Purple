import CryptoJS from 'crypto-js';

const SECRET_KEY = 'CodePurpleSecretKey2024!'; // In real app, store securely or generate dynamically

export const encrypt = (text) => {
  if (!text) return '';
  return CryptoJS.AES.encrypt(text, SECRET_KEY).toString();
};

export const decrypt = (cipherText) => {
  if (!cipherText) return '';
  try {
    const bytes = CryptoJS.AES.decrypt(cipherText, SECRET_KEY);
    const originalText = bytes.toString(CryptoJS.enc.Utf8);
    return originalText;
  } catch {
    return '';
  }
};
