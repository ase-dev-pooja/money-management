import React, { useRef } from 'react';
import { userLogin, successToast, errorToast } from '../Services';
import { Link, useHistory } from "react-router-dom";
import axios from 'axios';

function Login() {
    // const services = new Services();
    const passwordRef = useRef();
    const emailRef = useRef();
    const history = useHistory();
    const signIn = () => {
        const url = 'auth/login';

        var data = {
            "email": emailRef.current?.value,
            "password": passwordRef.current?.value
        }
        userLogin(data, url, (res) => {
            // console.log(res);
            if (res.status === 200) {
                localStorage.setItem('m-token', res.data.result.token);
                localStorage.setItem('user', JSON.stringify(res.data.result.data));
                successToast('Login successfully');
                axios.defaults.headers.common['Authorization'] = localStorage.getItem('m-token')
                console.log(`localStorage.getItem('m-token')`, localStorage.getItem('m-token'))
                history.push('/');
            }
            else {
                // console.log(errorToast())
                errorToast(res);
            }
        })
    }
    // console.log();
    return (
        <>
            <div className="login_form_wrap">
                <div className="login_form_inner">
                    <div className="login_logo_div ml-0 pb-4">
                    </div>
                    <div className="login_head">
                        <h1>Sign in </h1>
                        <p className="mb-md-0 fw-500">Please enter your credentials to proceed.</p>
                    </div>
                    <form>
                        <div className="form-group">
                            <label>EMAIL ADDRESS</label>
                            <input className="form-control" placeholder="" name="email" id="email" type="email" ref={emailRef} />
                        </div>
                        <div className="form-group">
                            <label>PASSWORD</label>
                            <input className="form-control" placeholder="" name="password" id="password" type="password" ref={passwordRef} />
                        </div>

                        <Link className="btn primary-btn" onClick={signIn}>Sign in</Link>
                        {/* <div className="login_bottom_content text-center">Dont’ have an account?  */}
                        {/* <Link className="c_orange" to="/register"> Sign up</Link> */}
                    </form>
                </div>
            </div>
        </>
    )
}

export default Login
