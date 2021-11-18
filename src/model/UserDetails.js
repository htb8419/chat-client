class UserDetails {
    user

    constructor(user) {
        let {username, accessToken, userInfo} = user
        let tokenParts = accessToken.split('.');
        let claim = JSON.parse(atob(tokenParts[1]));
        this.user = {
            username,
            accessToken,
            userInfo,
            claim
        };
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
        return this.user.userInfo;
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
