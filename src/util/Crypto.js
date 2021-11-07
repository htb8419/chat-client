const activeEncryption = eval(process.env.ACTIVE_ENCRYPTION)

function encryptMessage(message, key) {
    if (activeEncryption) {
        if (!key) {
            throw new Error('key is undefined !')
        }
        let encrypted = CryptoJS.AES.encrypt(message, key);
        return encrypted.toString()
    }
    return message
}

function decryptMessage(chipperText, key) {
    if (activeEncryption) {
        if (!key) {
            throw new Error('key is undefined !')
        }
        let decrypted = CryptoJS.AES.decrypt(chipperText, key)
        return decrypted.toString(CryptoJS.enc.Utf8)
    }
    return chipperText;
}

export {encryptMessage, decryptMessage}