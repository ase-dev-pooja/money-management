import React, { useState, useEffect } from 'react'
import ReactExport from "react-export-excel";
import { getAllTransactionBySwitch } from '../../Services';
import { SiMicrosoftexcel } from "react-icons/si";
import moment from 'moment';
import { Link } from 'react-router-dom';

const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;
const ExcelColumn = ReactExport.ExcelFile.ExcelColumn;

function Total() {
    const [dataSet, setDataSet] = useState([]);
    useEffect(() => {
        const val = {
            option: 'daily',
            filterDate: moment().format('YYYY-MM-DD')
        }
        const url = 'transaction/getAllTransactionBySwitch';
        getAllTransactionBySwitch(val, url, (res) => {
            const dailyData = [];
            if (res.status == 200) {
                console.log(res);
                res.data.result.data.map(item => item.data?.map((event) => {
                    dailyData.push({
                        Date: moment(event.transactionTime).format('YYYY-MM-DD h:mm:ss'),
                        Account: event.transactionType == 3 ? event.from.accountGroupName : event.account.accountGroupName,
                        Category: event.transactionType == 3 ? event.to.accountGroupName : event.category?.mainCategoryName,
                        Note: event.note,
                        Amount: event.amount,
                        "Income/Expense": event.transactionType == 3 ? 'Transfer' : event.transactionType == 1 ? 'Income' : 'Expense'
                    })
                }))
                setDataSet(dailyData);
            } else {
                console.log(res.message);
            }
        })
    }, []);
    console.log(dataSet, "dataSet", (new Date()).getTimezoneOffset());

    return (
        <div>
            <h1>Total</h1>
            <div className="flex">
                {/* <div>Budget</div> */}
                <div>
                    <Link to="/trans/budget">Budget Setting</Link>
                </div>
            </div>
            <ExcelFile element={<button className="secondary-btn flex align_center"><SiMicrosoftexcel /> Download Data</button>}>
                <ExcelSheet data={dataSet} name="Employees">
                    <ExcelColumn label="Date" value="Date" />
                    <ExcelColumn label="Account" value="Account" />
                    <ExcelColumn label="Category" value="Category" />
                    <ExcelColumn label="Note" value="Note" />
                    <ExcelColumn label="Amount" value="Amount" />
                    <ExcelColumn label="Income/Expense" value="Income/Expense" />
                </ExcelSheet>
            </ExcelFile>
        </div>
    )
}

export default Total
