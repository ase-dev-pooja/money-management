import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { getAllTransactionBySwitch, successToast, errorToast } from '../../Services';

function Weekly(props) {
    const { gotoDaily, getDailyData } = props;
    console.log(props, "weekly")
    return (
        <div>
            {/* <h1>Weekly</h1> */}
            <div>
                <table className='week_month_table'>
                    <tbody>
                        {
                            getDailyData?.slice(0).reverse().map(item =>
                                <tr onClick={() => gotoDaily(null, 0)}>
                                    <td><span>{moment(item.startDate).format('DD.MM')} ~ {moment(item.endDate).format('DD.MM')}</span></td>
                                    <td className="total_income">{item.totalIncome}</td>
                                    <td className="total_expense">{item.totalExpense}</td>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Weekly
