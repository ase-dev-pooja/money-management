import React from 'react';
import { Route, Redirect, Switch, BrowserRouter } from 'react-router-dom';
import Dashboard from "../components/Dashboard";
import Login from "../components/Login";
import Trans from '../components/Trans';
import Stats from '../components/Stats';
import Accounts from '../components/Accounts';
import LineChart from '../components/LineChart';
import TotalStats from '../components/TotalStats';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AccountDetail from '../components/AccountDetail';
import AddBudget from '../components/transition/AddBudget';

export default () => {
    // const [show, setshow] = useState('Login');
    console.log(localStorage.getItem('m-token'));
    // debugger;
    return (
        <div><ToastContainer />
            <div className="container__wrap">

                <Route render={(props) => (
                    localStorage.getItem('m-token')
                        ? <>
                            {/* <ToastContainer /> */}
                            <Dashboard {...props}>
                                <Switch>
                                    <Route exact path='/' component={() => { return <Redirect to="/trans" /> }} />
                                    <Route exact path='/login' component={() => { return <Redirect to="/trans" /> }} />
                                    <Route exact path='/trans' component={Trans} />
                                    <Route exact path='/stats/:id' component={Stats} />
                                    <Route exact path='/stats/:id/:id2' component={LineChart} />
                                    <Route exact path='/accounts' component={Accounts} />
                                    <Route exact path='/accounts/totalstats' component={TotalStats} />
                                    <Route exact path='/accounts/:id' component={AccountDetail} />
                                    <Route exact path='/trans/budget' component={AddBudget} />
                                </Switch>
                            </Dashboard ></>
                        : <>
                            {/* <ToastContainer /> */}
                            <Route exact path="/login" component={Login} />
                            <Redirect to="/login" />
                        </>
                )} />
            </div>
        </div>
    )
}


