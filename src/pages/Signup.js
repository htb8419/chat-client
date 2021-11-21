const Signup = () => {
    console.log("render signup page")
    return <main>
        <div className="container-fluid ">
            <div className="signup">
                <SignupForm/>
            </div>
        </div>
    </main>
}
const SignupForm = ({sendActiveCode}) => {
    let []
    const onClick=()=>{
        //sendActiveCode
    }
    return <form>
        <div className="form-group">
            <label htmlFor="exampleInputEmail1">
                موبایل/ایمیل
            </label>
            <input name="userAccount" type="text" className="form-control" aria-describedby="emailHelp"/>
            <small id="emailHelp" className="form-text text-muted">
                We'll never share your email with anyone else.
            </small>
        </div>
        <div className="form-group pt-2" >
            <button type="submit" className="btn btn-primary" onClick={sendActiveCode}>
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
