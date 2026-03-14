import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official'


function Income(props) {
    console.log(`props.data`, props.data)
    const [incomeData, setincomeData] = useState([])
    useEffect(() => {
        const newevent = []
        props.data?.map((event) => {
            console.log(event.categoryname?.charAt(0).toUpperCase() + event.categoryname?.slice(1).toLowerCase(), "data");
            newevent.push({
                name: event.categoryname?.charAt(0).toUpperCase() + event.categoryname?.slice(1).toLowerCase(),
                y: event.totalIncome
            })
        })
        setincomeData(newevent)
    }, [])
    console.log(`incomeData`, incomeData)

    const options = {
        title: {
            text: 'income'
        },
        colors: props.color,
        plotOptions: {
            series: {
                dataLabels: {
                    enabled: true,
                    format: '{point.name}<br/>{point.percentage:.1f}%'
                }
            }
        },
        series: [{
            type: 'pie',
            data: incomeData
        }]
    }
    return (
        incomeData.length != 0 ? <HighchartsReact
            highcharts={Highcharts}
            options={options}
        />
            : <h2>No data found</h2>
    )
}

export default Income
