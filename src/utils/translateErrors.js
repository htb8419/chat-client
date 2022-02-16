const ERROR_MESSAGES={
    freeAgentNoFound:'کار پشتیبان آنلاین برای پاسخ گویی به شما نیست.',
    agentIsBusy:'کاربر پشتیبان در حال مکالمه صوتی با فرد دیگری است.',
    NotAllowedError:'برای تماس صوتی نیاز به دسترسی به میکروفون است.',
    outOfServiceError:'سرور در دسترس نیست.',
    unknownError:'خطای سیستمی رخ داده است.'
}
const translateErrors = (errorCode) => {
    return ERROR_MESSAGES[errorCode]
}
export {
    ERROR_MESSAGES
}
export default translateErrors;