class UserDetails {
    user

    constructor(username,
                accessToken,
                claim,
                extraUserInfo) {
        this.user = {username, accessToken, claim, extraUserInfo}
    }

    get username() {
        return this.user.username
    }

    get accessToken() {
        return this.user.accessToken;
    }

    get claim() {
        return this.user.claim;
    }

    get extraUserInfo() {
        return this.user.extraUserInfo;
    }

    get sessionId() {
        let {additionalInformation} = this.user.claim;
        return additionalInformation['SID']
    }

    isValidate(userDetails) {
        if (!userDetails) {
            throw new Error('userDetails is undefined')
        }
        let {username, accessToken} = userDetails
        if (!(username && accessToken) || username.length === 0 || accessToken.length === 0) {
            throw new Error('invalid userDetails')
        }
        let segments = accessToken.split('.');
        if (!segments || segments.length !== 3) {
            throw new Error('invalid userDetails')
        }
    }

    toString = () => {
        return JSON.stringify(this.user)
    }
}

export default UserDetails
