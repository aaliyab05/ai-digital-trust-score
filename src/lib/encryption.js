import CryptoJS from 'crypto-js';

// Yeh aapki secret key hai—ise hamesha private rakhte hain
const SECRET_KEY = "Aaliya_Cyber_Security_Secret_2026"; 

// 🔐 Function to Encrypt (Data ko lock karne ke liye)
export const encryptData = (data) => {
    try {
        const ciphertext = CryptoJS.AES.encrypt(JSON.stringify(data), SECRET_KEY).toString();
        return ciphertext;
    } catch (error) {
        console.error("Encryption Error:", error);
        return null;
    }
};

// 🔓 Function to Decrypt (Data ko wapas padhne ke liye)
export const decryptData = (ciphertext) => {
    try {
        const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
        const originalText = bytes.toString(CryptoJS.enc.Utf8);
        return JSON.parse(originalText);
    } catch (error) {
        console.error("Decryption Error:", error);
        return null;
    }
};