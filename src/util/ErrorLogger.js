function log(event) {
    let errorInfo = {
        message: event.message,
        filename: event.filename,
        lineNumber: event.lineno,
        columnNumber: event.colno,
        ...sessionStorage
    }
    console.error("error info >> ", errorInfo)
}

export default log;
