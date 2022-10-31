import {memo} from "react";
import {DeliveryStatus} from "../../../messaging-module/model";

const MessageItemFooter = ({deliveryState,messageTime}) => {
    let deliveryStateIcon = '';
    if (deliveryState) {
        deliveryStateIcon = deliveryState === DeliveryStatus.SERVER_DELIVERY ?
            'fa-check' : 'fa-check-double';
    }

return  <div className="row">
    <div className="col-4 chat-msg-item-delivery">
        <i className={`message-delivery-status-icon fal fa-xs ${deliveryStateIcon}`}/>
    </div>
    <div className="col-8 chat-msg-item-time">
        {messageTime}
    </div>
</div>
}

export default memo(MessageItemFooter)
