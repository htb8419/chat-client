
const postMessageToParent=(eventType,detail={})=>{
    window.parent.postMessage({eventType,detail}, '*')
}
export default postMessageToParent