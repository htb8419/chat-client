import {useEffect, useRef, useState} from "react";
import XhrRequest from "../utils/XhrRequest";
import {MessageHeaders} from "../model";
import MimeTypes from "../model/MimeTypes";

const CAPTCHA_CHAR_REGEX = new RegExp("^[a-zA-Z0-9]+$");
const DATA_URL_PNG_PREFIX='data:image/png;base64,';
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

const SignupForm = () => {
    let [captchaText, setCaptchaText] = useState("")
    let [captcha, setCaptcha] = useState(null)
    let captchaImageEl = useRef()
    const onInputKeypress = (e) => {
        let str = String.fromCharCode(!e.charCode ? e.which : e.charCode);
        if (CAPTCHA_CHAR_REGEX.test(str)) {
            return true;
        }
        e.preventDefault();
        return false;
    }
    const onClick = () => {
        XhrRequest.POST(`http://127.0.0.1:8008/captcha/verify`,
            {"captchaId": captcha.id, "captchaText": captchaText},
            {[MessageHeaders.CONTENT_TYPE]: MimeTypes.APPLICATION_JSON})
            .then(response => {

                console.log("verify response >> ", response)
            }).catch(e => {
            setCaptchaText(null)
            console.log('verify error > ', e)
        })
    }
    const handleChangeInputText = (e) => setCaptchaText(e.target.value)
    useEffect(() => {
        XhrRequest.GET(`http://127.0.0.1:8008/captcha`).then(response => {
            setCaptcha(response)
            captchaImageEl.current.src =  `${DATA_URL_PNG_PREFIX}${response.image}`
        })
    }, [])
    console.log('render SignupForm > ', new Date())
    return <form>
        <div className="form-group ">
            <div className="row" style={{alignItems: "center", height: "6rem"}}>
                <img ref={captchaImageEl}/>
            </div>
        </div>
        <div className="form-group">
            <label htmlFor="exampleInputEmail1">
                متن تصویر امنیتی
            </label>
            <input autoFocus={true} type="text" className="form-control" aria-describedby="emailHelp" lang="en-GB"
                   value={captchaText}
                   onChange={handleChangeInputText}
                   onKeyPress={onInputKeypress}
            />
            <small id="emailHelp" className="form-text text-muted">
                <p>لطفا متن تصویر امنیتی را با دقت وارد نمایید</p>
            </small>
        </div>
        <div className="form-group">
            <button type="button" className="btn btn-primary" onClick={onClick}>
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
