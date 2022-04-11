const Warn = {
    freeAgentNoFound: 'کار پشتیبان آنلاین برای پاسخ گویی به شما نیست.',
    agentIsBusy: 'درخواست تماس از طرف کاربر پشتیبان رد شده است.'
}
const Error = {
    outOfService: 'سرویس در دسترس نیست',
    NotAllowedError: 'برای تماس صوتی نیاز به دسترسی به میکروفون است.',
    internalServiceError: 'خطای سیستمی رخ داده است.',
    maximumFileSizeViolation: 'اندازه فایل انتخابی نباید از 10Mb بیشتر باشد.',
    maximumMessageLenghtViolation: 'طول پیام شما نباید بیشتر از 255 کاراکتر باشد.'
}
const Info = {
    startConversationNote: 'برای شروع گفتگو پیامی بفرستید'
}
const Titles = {
    online_state: 'آنلاین',
    busy_state: 'در حال مکالمه',
    call_waiting_state: 'لطفا منتظر بمانید',
    typing_state: 'در حال نوشتن...',
    disconnect_call:'قطع'

}
const I18nMessages = {Error, Warn, Info, Titles}
export default I18nMessages