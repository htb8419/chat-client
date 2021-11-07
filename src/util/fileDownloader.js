import UserDetailsHolder from "./UserDetailsHolder";
import ApplicationConfig from "./ApplicationConfig";

export default function (event) {
    let fileMessageItemElement = event.target.closest('div.chat-msg-item')
    let {fileId} = fileMessageItemElement.dataset;
    let accessToken = UserDetailsHolder.getAccessToken();
    let a = document.createElement('a');
    a.href = `${ApplicationConfig.fileEndpoint}/${fileId}?access_token=${accessToken}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
}
