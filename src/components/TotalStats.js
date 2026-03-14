import moment from 'moment';
import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import HeaderTime from './HeaderTime';
import KeyboardBackspaceIcon from '@material-ui/icons/KeyboardBackspace';
import { getAllTransactionBySwitch, successToast, errorToast } from '../Services';
import LineAndBar from './LineAndBar';

function TotalStats() {
    const history = useHistory();
    const headerDate = useSelector(state => state.headerDate)
    console.log(moment(headerDate.end).format('DD/MM/YYYY'));
    const [lineChartData, setlineChartData] = useState({
        months: [],
        total: []
    })
    const [barChartData, setbarChartData] = useState({
        months: [],
        income: [],
        expense: []
    })
    // console.log(`val`, val)
    useEffect(() => {
        const val = {
            filterDate: moment(headerDate.start).format('YYYY-MM-DD')
        }
        const url = 'accounts/getTransactionByAccounts';
        getAllTransactionBySwitch(val, url, (res) => {
            console.log(res.data?.result.graphData, 'res.data');
            setlineChartData({
                ...lineChartData,
                months: res.data?.result.graphData.map(item => item.month),
                total: res.data?.result.graphData.map(item => item.total)
            });
            setbarChartData({
                ...barChartData,
                months: res.data?.result.graphData.map(item => item.month),
                income: res.data?.result.graphData.map(item => item.totalIncome),
                expense: res.data?.result.graphData.map(item => item.totalExpense)
            });
            if (res.status === 200) {
                // successToast('Login successfully');
            }
            else {
                errorToast(res.message);
                console.log(res.message);
            }
        })
    }, [headerDate])
    // console.log(`barChartData`, barChartData)

    const gotobackPage = () => {
        history.push('/accounts')
    }
    return (
        <>
            <header className='flex space_between'>
                <div className='flex align_center'>
                    <span onClick={gotobackPage}><KeyboardBackspaceIcon /></span>
                    <p>Total Stats</p>
                </div>
                <HeaderTime monthly='Monthly' />
            </header>
            <div>
                <p>Balance</p>
                <h2>{lineChartData.total[lineChartData.total?.length - 1]}</h2>
            </div>
            <LineAndBar lineChartData={lineChartData} barChartData={barChartData} />
        </>
    )
}

export default TotalStats
