import ChatUtils from "./ChatUtils";
import ChatClientElements from "../model/ChatClientElements";
import ChatMessage from "../model/ChatMessage";
import fileDownloader from "./fileDownloader";

let htmlTemplateRepo = {};

class HtmlTemplateHelper {

    static createMessageIn(message) {
        return HtmlTemplateHelper.createMessageItem(message, 'message-in');
    }

    static createMessageOut(message) {
        return HtmlTemplateHelper.createMessageItem(message, 'message-out');
    }

    static createMessageItem(message, templateId) {
        let messageItem = HtmlTemplateHelper.cloneTemplate(ChatClientElements.MESSAGE_ITEM_TEMPLATE);
        HtmlTemplateHelper.formatMessageContent(message, messageItem)
        let now = new Date();
        messageItem.querySelector('div.chat-msg-item-time').textContent = now.toLocaleTimeString('en-US', {hour12: false});
        messageItem.classList.add((templateId === 'message-in') ? 'chat-msg-in-item' : 'chat-msg-out-item')
        return messageItem;
    }

    static formatMessageContent(message, messageItem) {
        let messageContent = messageItem.querySelector('div.chat-msg-content');
        if ((typeof message === 'string') || ChatMessage.isTextMessage(message)) {
            let payload = (typeof message === 'string') ? message : message.payload

            if (!payload || payload.length < 1) {
                return null;
            }
            messageContent.textContent = payload;
            let charCodeAt = payload.charCodeAt(0);
            if (charCodeAt >= 65 && charCodeAt <= 122) {
                messageContent.style.textAlign = "left"
                messageContent.style.direction = "ltr"
            }
        } else if (ChatMessage.isFileMessage(message)) {
            messageContent.textContent = ''
            messageContent.style.whiteSpace = "unset"
            let fileMessageContent = HtmlTemplateHelper.cloneTemplate(ChatClientElements.MESSAGE_FILE_CONTENT_TEMPLATE);
            messageItem.onclick = fileDownloader
            messageItem.dataset.fileId = message.payload;
            fileMessageContent.querySelector('span.msg-item-filename').textContent = message.headers.fileName
            messageContent.appendChild(fileMessageContent);
        }
    }

    static cloneTemplate(templateId) {
        let template = HtmlTemplateHelper.getTemplate(templateId);
        if (!template) {
            throw 'template with id [' + templateId + "] no found!"
        }
        return template.content.cloneNode(true).children[0];
    }

    static getTemplate(templateId) {
        let template = htmlTemplateRepo[templateId];
        if (template) {
            return template;
        }
        template = ChatUtils.findElement(templateId);
        htmlTemplateRepo[templateId] = template;
        return template;
    }
}

export default HtmlTemplateHelper;
