const cacheElements = new Map();

class ChatUtils {
    static changeElementStyle(element, attr, val) {
        let e = ChatUtils.findElement(element);
        if (e) {
            e.style[attr] = val;
        }
    }

    static getCssClassList(element) {
        return ChatUtils.findElement(element).classList;
    }

    static addCssClass(element, className) {
        ChatUtils.findElement(element).classList.add(className);
    }

    static removeCssClass(element, className) {
        ChatUtils.findElement(element).classList.remove(className);
    }

    static containsCssClass(element, className) {
        ChatUtils.findElement(element).classList.contains(className);
    }

    static toggleClass(element, className) {
        ChatUtils.findElement(element).classList.toggle(className);
    }

    static toggleVisibility(element) {
        !element.style.display || element.style.display === 'none' ? element.style.display = 'block' : element.style.display = 'none'
    }

    static show(element, displayType) {
        ChatUtils.findElement(element).style.display = displayType ? displayType : 'block'
    }

    static hide(element) {
        ChatUtils.findElement(element).style.display = 'none'
    }

    static addEventListener(element, event, callback) {
        ChatUtils.findElement(element).addEventListener(event, callback);
    }

    static findElement(q) {
        if (typeof q === 'object') {
            return q;
        }
        if (cacheElements.has(q)) {
            return cacheElements.get(q)
        }
        let element = document.querySelector(q);
        if (!element) {
            throw "element not found! querySelector [ " + q + "]";
        }
        cacheElements.set(q, element);
        return element;
    }
}

export default ChatUtils;
