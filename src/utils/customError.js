class CustomError extends Error {
    constructor(message,statuscode =400) {
        super();
        this.statuscode = statuscode;
        this.message = message;
    }
}

module.exports = {CustomError};