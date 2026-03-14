import moment from 'moment';
import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux';
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official'
import { useHistory, useRouteMatch } from 'react-router-dom';
import HeaderTime from './HeaderTime';
import KeyboardBackspaceIcon from '@material-ui/icons/KeyboardBackspace';
import { getAllTransactionBySwitch, successToast, errorToast } from '../Services';
import { id } from 'date-fns/locale';
import DataList from './DataList';

function LineChart() {
    const history = useHistory();
    const { params } = useRouteMatch();
    // console.log(`params`, params)
    const headerDate = useSelector(state => state.headerDate)
    // console.log(headerDate);
    const [lineChartData, setlineChartData] = useState({
        months: [],
        data: [],
        total: 0
    })
    const [listData, setlistData] = useState([]);
    const getStatsData = () => {
        const val = {
            categoryName: params.id2?.split('_')[1],
            endDateForFilter: moment(headerDate.end).format('YYYY-MM-DD'),
            options: params.id.toLowerCase(),
            startDateForFilter: moment(headerDate.start).format('YYYY-MM-DD'),
        }
        const url = 'stats/getAllTransactionByCategory';
        getAllTransactionBySwitch(val, url, (res) => {
            console.log(res.data.result.graphData, 'res.data');
            setlineChartData({ ...lineChartData, total: res.data.result[`total${params.id2?.split('_')[0][0].toUpperCase() + params.id2?.split('_')[0].slice(1).toLowerCase()}`], months: res.data.result.graphData.map(item => params.id != 'Weekly' ? item.month : moment(item.startDate).format('DD/MM')), data: res.data.result.graphData.map(item => item[`total${params.id2?.split('_')[0][0].toUpperCase() + params.id2?.split('_')[0].slice(1).toLowerCase()}`]) });
            setlistData(res.data.result.categoryResponse);
            if (res.status === 200) {
                // successToast('Login successfully');
            }
            else {
                errorToast(res.message);
                console.log(res.message);
            }
        })
    }
    useEffect(() => {
        getStatsData();
    }, [headerDate])
    // console.log(`lineChartData`, lineChartData)
    const options = {
        title: {
            text: ''//params.id2
        },
        yAxis: {
            title: {
                text: ''
            }
        },
        xAxis: {
            categories: lineChartData.months
        },
        legend: {
            layout: 'vertical',
            align: 'right',
            verticalAlign: 'middle'
        },
        plotOptions: {
            series: {
                label: {
                    connectorAllowed: false
                },
            }
        },
        series: [{
            name: '',
            data: lineChartData.data
        }],
        responsive: {
            rules: [{
                condition: {
                    maxWidth: 500
                },
                chartOptions: {
                    legend: {
                        layout: 'horizontal',
                        align: 'center',
                        verticalAlign: 'bottom'
                    }
                }
            }]
        }
    }
    const gotobackPage = () => {
        history.push(`/stats/${params.id}`)
    }
    console.log(`listData`, listData)
    return (<>
        <header className='flex space_between'>
            <div className='flex align_center'>
                <span onClick={gotobackPage}><KeyboardBackspaceIcon /></span>
                <p>{params.id2?.split('_')[1][0].toUpperCase() + params.id2?.split('_')[1].slice(1).toLowerCase()}</p>
            </div>
            <HeaderTime monthly={params.id} />
        </header>
        <div className='total' style={{ margin: '10px' }}>
            <p >Total Balance</p>
            <h2 style={{ margin: 0 }}>{lineChartData.total}</h2>
        </div>
        {
            <HighchartsReact
                highcharts={Highcharts}
                options={options}
            />

        }
        <DataList dataList={listData} headerDate={headerDate} getallData={getStatsData} />
    </>)
}

export default LineChart
