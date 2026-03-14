import moment from 'moment';
import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux';
import AppBar from '@material-ui/core/AppBar';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Typography from '@material-ui/core/Typography';
import { getAllTransactionBySwitch, successToast, errorToast } from '../Services';

import Income from './stats/Income';
import Expenses from './stats/Expenses';
import HeaderTime from './HeaderTime';
import { Link, Route, Switch, useHistory, useRouteMatch } from 'react-router-dom';
import LineChart from './LineChart';

function Stats() {
    const history = useHistory();
    const [value, setValue] = useState(0);
    const { params } = useRouteMatch();
    const [monthly, setmonthly] = useState(params.id)
    // console.log(`localStorage.getItem('filter')`, localStorage.getItem('filter'), monthly)
    const [show, setshow] = useState('income')
    const headerDate = useSelector(state => state.headerDate)
    console.log(`headerDate`, headerDate)
    const [statsData, setstatsData] = useState({})
    const [totalValue, settotalValue] = useState({
        totalIncome: '',
        totalExpense: ''
    })
    useEffect(() => {
        const val = monthly == 'Monthly' || monthly == 'Annually' ? {
            option: monthly.toLowerCase(),
            filterDate: moment(headerDate.start).format('YYYY-MM-DD')
        }
            : {
                option: monthly.toLowerCase(),
                startDateForFilter: moment(headerDate.start).format('YYYY-MM-DD'),
                endDateForFilter: moment(headerDate.end).format('YYYY-MM-DD')
            }
        console.log(`val--------------------------------------`, val)
        const url = 'stats/getAllTransactionBySwitch';
        getAllTransactionBySwitch(val, url, (res) => {
            console.log(res.data, 'res.data');
            if (res.status === 200) {
                setstatsData(res.data.result)
                settotalValue({ totalIncome: res.data.result.income.totalIncome, totalExpense: res.data.result.expense.totoalExpense })
                // successToast('Login successfully');
            }
            else {
                errorToast(res.message);
                console.log(res.message);
            }
        })
    }, [headerDate, monthly])
    useEffect(() => {
        const params = new URLSearchParams()
        // params.append('name', monthly)
        history.push(`/stats/${monthly}`)
    }, [monthly])
    console.log(`statsData`, statsData[show]?.data)
    const handleChange = (event, newValue) => {
        setValue(newValue);
        if (newValue == 1) {
            setshow('expense')
        }
        else {
            setshow('income')
        }
    };

    function TabPanel(props) {
        const { children, value, index, ...other } = props;

        return (
            <div
                role="tabpanel"
                hidden={value !== index}
                id={`scrollable-force-tabpanel-${index}`}
                aria-labelledby={`scrollable-force-tab-${index}`}
                {...other}
            >
                {value === index && (
                    <div p={3}>
                        <Typography>{children}</Typography>
                    </div>
                )}
            </div>
        );
    }

    function a11yProps(index) {
        return {
            id: `scrollable-force-tab-${index}`,
            'aria-controls': `scrollable-force-tabpanel-${index}`,
        };
    }
    const onSelectChange = (e) => {
        setmonthly(e.target.value)
        // localStorage.setItem('filter', JSON.stringify(e.target.value))
    }
    const chart_color = [];
    statsData[show]?.data.map((item) => {
        chart_color.push(`rgb(${parseInt((Math.random()) * 180)},${parseInt((Math.random()) * 80)},${parseInt((Math.random()) * 30)})`)
    });
    console.log(chart_color);
    return (
        <div>
            <div className='flex space_between'>
                <HeaderTime monthly={monthly} />
                <select name='display-type' value={monthly} onChange={onSelectChange}>
                    <option name='week' value='Weekly'>Weekly</option>
                    <option name='month' value='Monthly'>Monthly</option>
                    <option name='annual' value='Annually'>Annually</option>
                    <option name='period' value='Period'>Period</option>
                </select>
            </div>
            <AppBar position="static" color="default">
                <Tabs
                    value={value}
                    onChange={handleChange}
                    variant="scrollable"
                    scrollButtons="on"
                    indicatorColor="primary"
                    textColor="primary"
                    aria-label="scrollable force tabs example"
                >
                    <Tab label={`Income ${totalValue.totalIncome}`} {...a11yProps(0)} />
                    <Tab label={`Expenses ${totalValue.totalExpense}`} {...a11yProps(1)} />
                </Tabs>
            </AppBar>
            <TabPanel value={value} index={0}>
                <Income data={statsData[show]?.data} color={chart_color} />
            </TabPanel>
            <TabPanel value={value} index={1}>
                <Expenses data={statsData[show]?.data} color={chart_color} />
            </TabPanel>
            <div className="category_list flex flex_column">
                {statsData[show]?.data.map((item, i) =>
                    item.transactionType != 3 &&
                    <>
                        <Link to={`/stats/${monthly}/${show}_${item.categoryname?.toLowerCase()}`} className='flex space_between' download>
                            <div >
                                <span style={{ backgroundColor: chart_color[i], color: '#fff' }}>{(item[`total${show[0].toUpperCase() + show.slice(1).toLowerCase()}`] * 100 / totalValue[`total${show[0].toUpperCase() + show.slice(1).toLowerCase()}`]).toFixed(1) + '%'} </span>
                                {item.categoryname}
                            </div>
                            <div>
                                {item[`total${show[0].toUpperCase() + show.slice(1).toLowerCase()}`]}
                            </div>
                        </Link>
                    </>
                )
                }

            </div>
        </div>
    )
}

export default Stats
