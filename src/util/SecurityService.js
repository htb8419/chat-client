import UserDetailsHolder from "./UserDetailsHolder";

class SecurityService {

    static isCustomerUser() {
        let accessToken = UserDetailsHolder.getAccessToken();
        let tokenClaim = accessToken.split('.');
        let userInfo = JSON.parse(window.atob(tokenClaim[1]));
        let {authorities} = userInfo;
        return authorities.indexOf('ROLE_CUSTOMER') >= 0
    }

}

export default SecurityService