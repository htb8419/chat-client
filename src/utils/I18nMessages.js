const Warn = {
    freeAgentNoFound: 'کار پشتیبان آنلاین برای پاسخ گویی به شما نیست.',
    agentIsBusy: 'کاربر در حال مکالمه با فرد دیگری است.',
    noCallResponse:"عدم برقراری تماس صوتی",
    callRejected:"برقراری تماس موفقیت آمیز نبود"
}
const Error = {
    outOfService: 'سرویس در دسترس نیست',
    NotAllowedError: 'برای تماس صوتی نیاز به دسترسی به میکروفون است.',
    internalServiceError: 'خطای سیستمی رخ داده است.'
}
const Info = {
    startConversationNote: 'برای شروع گفتگو پیامی بفرستید',
    agentCanNotAnswer:"کاربر پشتیبان در حال "
}
const Titles = {
    online_state: 'آنلاین',
    busy_state: 'در حال مکالمه',
    typing_state: 'در حال نوشتن...',
    disconnect_call:'قطع'

}
const I18nMessages = {Error, Warn, Info, Titles}
export default I18nMessages