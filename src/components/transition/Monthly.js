import moment from 'moment';
import React, { useEffect, useState } from 'react';

function Monthly(props) {
    const { getDailyData, setheaderDate, gotoCalendar } = props

    const onMonthClick = (month) => {
        setheaderDate(moment().set('month', month))
        gotoCalendar(null, 1)
    }
    return (
        <div>
            <div>
                <table className='week_month_table month_table'>
                    <tbody>
                        {
                            getDailyData?.slice(0).reverse().map(item =>
                                <tr onClick={() => onMonthClick(item.month)}>
                                    <td><span>{item.month?.substring(0, 3)}</span></td>
                                    <td className='total_income'>{item.totalIncome}</td>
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

export default Monthly
