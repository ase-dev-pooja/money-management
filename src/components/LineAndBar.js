import React from 'react'
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official'

function LineAndBar(props) {
    const { lineChartData, barChartData } = props
    const options = {
        title: {
            text: ''
        },
        yAxis: {
            title: {
                text: ''
            }
        },
        xAxis: {
            categories: lineChartData.months,
            labels: {
                formatter: function () {
                    console.log('abcd---------------', this.chart.series[0].data);
                    return `${this.value} </br> ${this.chart.series[0].data.find(_ => _.category === this.value)?.y}`;
                }
            }
        },
        series: [{
            name: 'Total',
            data: lineChartData.total
        }],
        colors: [
            'green'
        ],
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
    const options2 = {
        chart: {
            type: 'column'
        },
        title: {
            text: ''
        },
        yAxis: {
            title: {
                text: ''
            }
        },
        xAxis: {
            categories: barChartData.months,
            labels: {
                formatter: function () {
                    // console.log(this.chart.series[0]['data'], 'Data', this.chart.series[0].yData, this.pos, "hnk>>>");
                    return `${this.value} 
                    </br > <span style='color:#1c44f1'>${this.chart.series[0].yData[this.pos]}</span>
                    </br > <span style='color:#ff0000'>${this.chart.series[1].yData[this.pos]}</span>`
                }
            }
        },
        series: [{
            name: 'Income',
            data: barChartData.income
        },
        {
            name: 'Expense',
            data: barChartData.expense
        }],
        colors: [
            '#1c44f1',
            '#ff0000'
        ],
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
    return (
        <div>
            <HighchartsReact
                highcharts={Highcharts}
                options={options}
            />
            <HighchartsReact
                highcharts={Highcharts}
                options={options2}
            />
        </div>
    )
}

export default LineAndBar
