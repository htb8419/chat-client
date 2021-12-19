import UserDetails from "../model/UserDetails";

const _USER_DETAILS_KEY = "userDetails"


class UserDetailsHolder {
    static userDetails

    static validateUser(userDetails) {
        if (!userDetails) {
            throw new Error('userDetails is undefined')
        }
    }

    static isValidUser({username, accessToken}) {
        if (!(username && accessToken) || username.length === 0 || accessToken.length === 0) {
            return false
        }
        let segments = accessToken.split('.');
        if (!segments || segments.length !== 3) {
            return false
        }
    }

    static buildUserDetails(accessToken, extraUserInfo) {
        let tokenParts = accessToken.split('.', 3);
        let claim = JSON.parse(atob(tokenParts[1]));
        return new UserDetails(claim['user_name'], accessToken, claim, extraUserInfo)
    }

    static setUserDetails(userDetails) {
        //TODO  product mode ,sessionStorage.clear()
        this.validateUser(userDetails)
        try {
            sessionStorage.setItem(_USER_DETAILS_KEY, userDetails.toString());
            UserDetailsHolder.userDetails = userDetails
            return UserDetailsHolder.userDetails
        } catch (e) {
            throw new Error('invalid userDetails')
        }
    }

    static getUserDetails() {
        if (UserDetailsHolder.userDetails) {
            return UserDetailsHolder.userDetails;
        }
        try {
            let str = sessionStorage.getItem(_USER_DETAILS_KEY);
            if (str) {
                let ud = JSON.parse(str);
                return UserDetailsHolder.setUserDetails(ud)
            }
        } catch (e) {
            console.error(e)
        }
        throw new Error('userDetails is undefined')
    }

    static getSessionId() {
        return UserDetailsHolder.getUserDetails().sessionId;
    }

    static getUsername() {
        return UserDetailsHolder.getUserDetails().username
    }

    static getAccessToken() {
        return UserDetailsHolder.getUserDetails().accessToken;
    }

    static isCustomerUser() {
        let {claim} = UserDetailsHolder.getUserDetails()
        return claim.authorities.indexOf('ROLE_CUSTOMER') >= 0
    }
}

export default UserDetailsHolder
