const activeEncryption = eval(process.env.ACTIVE_ENCRYPTION)

function encryptMessage(message, key) {
    if (activeEncryption) {
        if (!key) {
            throw new Error('key is undefined !')
        }
        let encrypted = window.CryptoJS.AES.encrypt(message, key);
        return encrypted.toString()
    }
    return message
}

function decryptMessage(chipperText, key) {
    if (activeEncryption) {
        if (!key) {
            throw new Error('key is undefined !')
        }
        let decrypted = window.CryptoJS.AES.decrypt(chipperText, key)
        return decrypted.toString(window.CryptoJS.enc.Utf8)
    }
    return chipperText;
}

export {encryptMessage, decryptMessage}
