import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { getCategory, errorToast } from '../Services';
import AssessmentIcon from '@material-ui/icons/Assessment';
import { Link, useHistory } from 'react-router-dom';

function Accounts() {
    const [accountList, setaccountList] = useState([]);
    const [total, settotal] = useState({
        assets: 0,
        liabilities: 0,
        total: 0
    });
    const history = useHistory();
    useEffect(() => {
        const url = 'accounts/getAlltransactionByAccounts';
        getCategory(url, (res) => {
            setaccountList(res.data?.result.accountData)
            settotal({
                assets: res.data?.result.total.totalIncome,
                liabilities: res.data?.result.total.totalExpense,
                total: res.data?.result.total.total
            })
            if (res.status === 200) {
                // successToast('Login successfully');
            }
            else {
                errorToast(res.message);
            }
        })
    }, [])
    // console.log(accountList);
    const onAccountClick = (accountName) => {
        console.log(`accountName`, accountName)
        history.push(`/accounts/${accountName.toLowerCase()}`)
    }
    return (
        <div>
            <div className='flex space_between align_center'>
                <h1>Accounts</h1>
                <Link to='accounts/totalstats'><AssessmentIcon style={{ fontSize: '40px' }} /></Link>

            </div>
            <div className='flex space_around top_total'>
                <div><p>Assets</p><p className="total_income">{total.assets}</p></div>
                <div><p>Lialities</p><p className="total_expense">{total.liabilities}</p></div>
                <div><p>Total</p><p className="Ttotal">{total.total}</p></div >
            </div >
            <div className="daily_data">
                <ul>
                    {
                        accountList?.map(item =>
                            <li className='flex space_between account_list' onClick={() => onAccountClick(item._id)}>
                                <span className="">{item._id}</span>
                                <span className={item.totalIncome - item.totalExpense < 0 ? 'total_expense' : 'total_income'}>{item.totalIncome - item.totalExpense}</span>
                            </li>
                        )
                    }
                </ul>
            </div>
        </div>
    )
}

export default Accounts
