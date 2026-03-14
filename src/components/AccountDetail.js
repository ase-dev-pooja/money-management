import moment from 'moment';
import React, { useState, useEffect } from 'react'
import { useHistory, useRouteMatch } from 'react-router'
import HeaderTime from './HeaderTime';
import AssessmentIcon from '@material-ui/icons/Assessment';
import ViewListIcon from '@material-ui/icons/ViewList';
import KeyboardBackspaceIcon from '@material-ui/icons/KeyboardBackspace';
import KeyboardArrowRightIcon from '@material-ui/icons/KeyboardArrowRight';
import KeyboardArrowLeftIcon from '@material-ui/icons/KeyboardArrowLeft';
import LineAndBar from './LineAndBar';
import { getAllTransactionBySwitch, successToast, errorToast } from '../Services';
import DataList from './DataList';

function AccountDetail() {
    const { params } = useRouteMatch();
    const history = useHistory();
    const [headerDate, setheaderDate] = useState(moment());
    const [accountData, setaccountData] = useState([]);
    const [lineChartData, setlineChartData] = useState([]);
    const [barChartData, setbarChartData] = useState([]);
    const [icon, seticon] = useState(true);
    const [total, settotal] = useState({
        deposit: 0,
        withdrawal: 0,
        total: 0,
        balance: 0
    });
    useEffect(() => {
        getAccountData();
    }, [headerDate, icon])

    const getAccountData = () => {
        const val = {
            filterDate: moment(headerDate).format('YYYY-MM-DD'),
            accountName: params.id
        }
        const url = `accounts/getTransactionByOneAccount${icon ? '' : 'Graph'}`;
        getAllTransactionBySwitch(val, url, (res) => {
            settotal({ deposit: res.data?.result.totalIncome, withdrawal: res.data?.result.totalExpense, total: res.data?.result.total, balance: 0 })
            if (icon) {
                setaccountData(res.data?.result.accountData)
            }
            else {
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
            }
            if (res.status === 200) {
                // successToast('Login successfully');
            }
            else {
                errorToast(res.message);
            }
        })
    }
    const onPrevClick = () => {
        setheaderDate(moment(headerDate).subtract(1, 'month'))
    }
    const onNextClick = () => {
        setheaderDate(moment(headerDate).add(1, 'month'))
    }
    const changeIcon = () => {
        seticon((oldIcon) => !oldIcon)
    }
    const gotobackPage = () => {
        history.push(`/accounts`)
    }
    return (
        <>
            <div>
                <header className='flex space_between'>
                    <div className='flex align_center'>
                        <span onClick={gotobackPage}><KeyboardBackspaceIcon /></span>
                        <p>{params.id[0].toUpperCase() + params.id.slice(1).toLowerCase()}</p>
                    </div>
                    <div className="">
                        <div className='flex align_center'>
                            <button onClick={onPrevClick}><KeyboardArrowLeftIcon /></button>
                            <h3 style={{ margin: '0 10px' }}>
                                {headerDate.format('YYYY MMM')}
                            </h3>
                            <button onClick={onNextClick}><KeyboardArrowRightIcon /></button>
                        </div>
                    </div>
                </header>
                <div style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>
                    <p>Statement</p>
                    <div className='flex space_between align_center'>
                        <h3>{moment(headerDate).startOf('month').format('DD.MM.YYYY')} ~ {moment(headerDate).endOf('month').format('DD.MM.YYYY')}</h3>
                        <button onClick={changeIcon}>
                            {icon
                                ? <AssessmentIcon style={{ fontSize: '30px' }} />
                                : <ViewListIcon style={{ fontSize: '30px' }} />}
                        </button>
                    </div>
                </div>
                <div className='flex space_around top_total'>
                    <div><p>Deposite</p><p className="total_income">{total.deposit}</p></div>
                    <div><p>Withdrawal</p><p className="total_expense">{total.withdrawal}</p></div>
                    <div><p>Total</p><p className="Ttotal"></p>{total.total}</div >
                    <div><p>Balance</p><p className="total_expense">{total.balance}</p></div >
                </div >
            </div >
            {icon
                ? <DataList dataList={accountData} headerDate={headerDate} getallData={getAccountData} />
                : <LineAndBar lineChartData={lineChartData} barChartData={barChartData} />}
        </>
    )
}

export default AccountDetail
