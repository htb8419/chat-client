class JwtUtil {
    static getSessionId(accessToken){
        let tokenClaim = accessToken.split('.');
        let userInfo = JSON.parse(window.atob(tokenClaim[1]));
        let {additionalInformation} = userInfo;
        return additionalInformation['SID'];
    }

}

export default JwtUtil