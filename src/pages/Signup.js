import {useEffect, useRef, useState} from "react";
import XhrRequest from "../utils/XhrRequest";

const Signup = () => {


    console.log('render Signup > ', new Date())
    return <main>
        <div className="container-fluid ">
            <div className="signup">
                <SignupForm/>
            </div>
        </div>
    </main>
}
const onClick = (captchaId,captchaText) => {


    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    fetch(`http://127.0.0.1:8008/captcha/verify`,
        {'method': 'POST', body: {"captchaId": captchaId,        "captchaText": captchaText},
            headers:myHeaders}
    ).then(response => {
        console.log("verify response >> ", response)
    }).catch(e => {
        console.log('verify error > ', e)
    })
}
const SignupForm = () => {
    let [captchaText, setCaptchaText] = useState("")
    let [captcha, setCaptcha] = useState(null)
    let captchaImageEl = useRef()

    const handleChangeInputText = (e) => setCaptchaText(e.target.value)
    useEffect(() => {
        console.log('get captcha  > ', new Date())
        XhrRequest.GET(`http://127.0.0.1:8008/captcha`).then(response => {
            setCaptcha(response)
            captchaImageEl.current.src = 'data:image/png;base64,' + response.image
        })
    }, [])
    console.log('render SignupForm > ', new Date())
    return <form>

        <div className="form-group ">
            <div className="row " style={{alignItems: "center", height: "6rem"}}>
                <img ref={captchaImageEl}/>
            </div>
        </div>
        <div className="form-group">
            <label htmlFor="exampleInputEmail1">
                متن تصویر امنیتی
            </label>
            <input type="text" className="form-control" aria-describedby="emailHelp"
                   value={captchaText}
                   onChange={handleChangeInputText}
            />
            <small id="emailHelp" className="form-text text-muted">
                <p>لطفا متن تصویر امنیتی را با دقت وارد نمایید</p>
            </small>
        </div>
        <div className="form-group">
            <button type="submit" className="btn btn-primary" onClick={()=>onClick(captcha.id,captchaText)}>
                ارسال
            </button>
        </div>
    </form>
}
const TicketForm = () => {
    return <form>
        <div className="form-group">
            <label htmlFor="exampleInputEmail1">
                کد ارسال شده
            </label>
            <input type="email" className="form-control" aria-describedby="emailHelp"/>
            <small id="emailHelp" className="form-text text-muted">
                لطفا کد ارسال شده به موبایل/ایمیل را وارد نمائید.
            </small>
        </div>
        <div className="form-group pt-2">
            <button type="submit" className="btn btn-primary">
                ورود
            </button>
        </div>
    </form>
}
export default Signup
