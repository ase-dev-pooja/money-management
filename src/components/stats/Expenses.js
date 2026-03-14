import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official'


function Expense(props) {
    console.log(`props.data`, props.data)
    const [expenseData, setexpenseData] = useState([])
    useEffect(() => {
        const newevent = []
        props.data?.map((event) => {
            event.transactionType != 3 &&
                newevent.push({
                    name: event.categoryname[0].toUpperCase() + event.categoryname.slice(1).toLowerCase(),
                    y: event.totalExpense
                })
        })
        setexpenseData(newevent)
    }, [])
    console.log(`expenseData`, expenseData)

    const options = {
        title: {
            text: 'expense'
        },
        plotOptions: {
            series: {
                dataLabels: {
                    enabled: true,
                    format: '{point.name}<br/>{point.percentage:.1f}%'
                }
            }
        },
        colors: props.color,
        series: [{
            type: 'pie',
            data: expenseData
        }]
    }
    return (
        expenseData.length != 0 ? <HighchartsReact
            highcharts={Highcharts}
            options={options}
        />
            : <h2>No data found</h2>
    )
}

export default Expense
