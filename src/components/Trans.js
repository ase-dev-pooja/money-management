import React, { useEffect, useContext, useState } from 'react';
import AppBar from '@material-ui/core/AppBar';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Typography from '@material-ui/core/Typography';

import Daily from './transition/Daily';
import Calendars from './transition/Calendars';
import Weekly from './transition/Weekly';
import Monthly from './transition/Monthly';
import Total from './transition/Total';
import Button from '@material-ui/core/Button';
import { useHistory, useRouteMatch } from "react-router-dom";
// import HeaderTime from './HeaderTime';
import KeyboardArrowRightIcon from '@material-ui/icons/KeyboardArrowRight';
import KeyboardArrowLeftIcon from '@material-ui/icons/KeyboardArrowLeft';
import { useDispatch, useSelector } from 'react-redux';
import AddTransition from "./AddTransition";
import { getAllTransactionBySwitch, successToast, errorToast } from '../Services';
import moment from 'moment';
import { Context } from './Dashboard';

function TabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div>
            <div p={3}>
                <Typography>{children}</Typography>
            </div>
        </div>
    );
}

function Trans() {
    const { setOpen } = useContext(Context);
    const [monthly, setmonthly] = useState('Daily')
    const history = useHistory();
    const rousterMatch = useRouteMatch();
    // console.log(rousterMatch, "router", window.location.search);
    const [displaytotal, setdisplaytotal] = useState({
        income: 0,
        expenses: 0
    })
    const [transitionDatabySwitch, settransitionDatabySwitch] = useState(null)
    // const headerDate = useSelector(state => state.headerDate)
    const [headerDate, setheaderDate] = useState(moment());

    useEffect(() => {
        setOpen({ getData: getDailyData })
        const search_url = new URLSearchParams(window.location.search).get('tab')
        console.log(search_url, "adszfsddfsxdf");
        setValue(search_url || 0);
        if (search_url == 1)
            setmonthly('Calendar')
        else if (search_url == 2)
            setmonthly('Weekly')
        else if (search_url == 3)
            setmonthly('Monthly')
        else
            setmonthly('Daily')
    }, [])
    useEffect(() => {
        getDailyData();
    }, [headerDate, monthly])
    const [value, setValue] = useState(0);

    const handleChange = (event, newValue) => {
        if (newValue == 1)
            setmonthly('Calendar')
        else if (newValue == 2)
            setmonthly('Weekly')
        else if (newValue == 3)
            setmonthly('Monthly')
        else
            setmonthly('Daily')
        setValue(newValue);
        history.push(`/trans?tab=${newValue}`)
    };
    function getDailyData() {
        console.log('getdailydata');
        const val1 = {
            option: 'monthly',
            filterDate: moment(headerDate).format('YYYY-MM-DD')
        }
        const url1 = 'transaction/getAllTransactionBySwitch';
        getAllTransactionBySwitch(val1, url1, (res) => {
            if (monthly !== 'Monthly') {
                setdisplaytotal({
                    ...displaytotal,
                    income: res?.data?.result.data.filter(item => item.month == moment(headerDate).format('MMMM'))[0].totalIncome,
                    expenses: res?.data?.result.data.filter(item => item.month == moment(headerDate).format('MMMM'))[0].totalExpense,
                })
            }
            else {
                settransitionDatabySwitch(res.data?.result.data)
                const income = res.data?.result.data.reduce((total, val) => total + parseFloat(val.totalIncome), 0)
                const expenses = res.data?.result.data.reduce((total, val) => total + parseFloat(val.totalExpense), 0)
                setdisplaytotal({
                    income: income,
                    expenses: expenses
                })
            }
        })
        if (monthly != 'Monthly') {
            const val = {
                option: monthly.toLowerCase(),
                filterDate: moment(headerDate).format('YYYY-MM-DD')
            }
            const url = 'transaction/getAllTransactionBySwitch';
            getAllTransactionBySwitch(val, url, (res) => {

                settransitionDatabySwitch((old) => res.data?.result.data)
                if (res.status === 200) {
                    // successToast('Login successfully');
                }
                else {
                    errorToast(res.message);
                }
            })
        }
    }
    console.log('transitionDatabySwitch', transitionDatabySwitch)
    const onPrevClick = () => {
        if (monthly == 'Monthly') { setheaderDate(moment(headerDate).subtract(1, 'year')) }
        else if (monthly != 'Monthly') { setheaderDate(moment(headerDate).subtract(1, 'month')) }
    }
    const onNextClick = () => {
        if (monthly == 'Monthly') { setheaderDate(moment(headerDate).add(1, 'year')) }
        else if (monthly != 'Monthly') { setheaderDate(moment(headerDate).add(1, 'month')) }
    }
    console.log(`value`, value)
    return (
        <div>
            <div className="flex space_between align_center p-3">
                {/* <HeaderTime monthly={monthly} /> */}
                <div className='flex align_center'>
                    {monthly != 'Period' && <button onClick={onPrevClick}><KeyboardArrowLeftIcon /></button>}
                    <h3 style={{ margin: '0 10px' }}>
                        {monthly == 'Monthly' && headerDate.format('YYYY')}
                        {monthly != 'Monthly' && headerDate.format('YYYY MMM')}
                    </h3>
                    {monthly != 'Period' && <button onClick={onNextClick}><KeyboardArrowRightIcon /></button>}
                </div>
                <div className="">
                    <Button variant="outlined" color="primary" onClick={() => setOpen({ open: true })}>
                        Add Transition
                    </Button>
                    <AddTransition />
                </div>
            </div>
            <AppBar position="static" color="default" className="trans_tabs">
                <Tabs
                    value={value}
                    onChange={handleChange}
                    variant="scrollable"
                    scrollButtons="on"
                    indicatorColor="secondary"   //#e91e63
                    textColor="primary"
                    aria-label="scrollable force tabs example"
                >
                    <Tab label="Daily" />
                    <Tab label="Calendar" />
                    <Tab label="Weekly" />
                    <Tab label="Monthly" />
                    <Tab label="Total" />
                </Tabs>
            </AppBar>
            <div className='flex space_around top_total'>
                <div><p>Income</p><p className="total_income">{displaytotal.income}</p></div>
                <div><p>Expenses</p><p className="total_expense">{displaytotal.expenses}</p></div>
                <div><p>Total</p><p className="Ttotal">{displaytotal.income - displaytotal.expenses}</p></div >
            </div >
            {value == 0 && <TabPanel id={0}>
                <Daily headerDate={headerDate} getDailyData={transitionDatabySwitch} />
            </TabPanel>}
            {value == 1 && <TabPanel id={1}>
                <Calendars headerDate={headerDate} getDailyData={getDailyData} calendarData={transitionDatabySwitch} />
            </TabPanel>}
            {value == 2 && <TabPanel id={2}>
                <Weekly gotoDaily={handleChange} getDailyData={transitionDatabySwitch} />
            </TabPanel>}
            {value == 3 && <TabPanel id={3}>
                <Monthly gotoCalendar={handleChange} getDailyData={transitionDatabySwitch} setheaderDate={setheaderDate} />
            </TabPanel>}
            {value == 4 && <TabPanel id={4}>
                <Total headerDate={headerDate} />
            </TabPanel>}
        </div >
    )
}

export default Trans
