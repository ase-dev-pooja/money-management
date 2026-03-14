import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { OnPrevClick, OnNextClick } from '../redux/action';
import moment from 'moment';
import KeyboardArrowRightIcon from '@material-ui/icons/KeyboardArrowRight';
import KeyboardArrowLeftIcon from '@material-ui/icons/KeyboardArrowLeft';
import 'date-fns';
import Grid from '@material-ui/core/Grid';
import DateFnsUtils from '@date-io/date-fns';
import { MuiPickersUtilsProvider, DatePicker } from '@material-ui/pickers';
import DateRangeIcon from '@material-ui/icons/DateRange';

function HeaderTime({ monthly }) {
    const headerDate = useSelector(state => monthly == 'Monthly' || monthly == 'Annually' ? state.headerDate.start : state.headerDate)
    // console.log('=======================', moment(headerDate.start).format('L'));
    // console.log('=======================', moment(headerDate.end).format('L'));
    const [week, setweek] = useState({
        start: moment(headerDate.start).startOf('week'),
        end: moment(headerDate.end).endOf('week')
    })
    const [period, setperiod] = useState({
        start: moment(headerDate.start).startOf('month'),
        end: moment(headerDate.end).endOf('month')
    })
    const dispatch = useDispatch();
    const startDate = useRef();
    const endDate = useRef();

    useEffect(() => {
        console.log(`monthly`, monthly)
        setweek({
            ...week,
            start: moment(headerDate.start).startOf('week'),
            end: moment(headerDate.end).endOf('week')
        })
        if (monthly == 'Weekly')
            dispatch(OnPrevClick(2, moment(headerDate.start).startOf('week'), moment(headerDate.end).endOf('week')))
        else if (monthly == 'Period') {
            console.log(`monthly==================================`, monthly)
            dispatch(OnPrevClick(2, moment(headerDate.start).startOf('month'), moment(headerDate.end).endOf('month')))
        }
    }, [monthly])
    useEffect(() => {
        setperiod({
            ...period,
            start: moment(headerDate.start).startOf('month'),
            end: moment(headerDate.end).endOf('month')
        })
    }, [monthly])
    console.log(`weekdates`, headerDate)
    const onPrevclick = () => {
        console.log('Previous');
        if (monthly == 'Annually') { dispatch(OnPrevClick(1)) }
        else if (monthly == 'Monthly') { dispatch(OnPrevClick(0)) }
        else if (monthly == 'Weekly') {
            console.log(`week.start week.end`, moment(week.start).format('DD/MM/YYYY'), moment(week.end).format('DD/MM/YYYY'))
            dispatch(OnPrevClick(2, moment(week.start).subtract(7, 'days'), moment(week.end).subtract(7, 'days')))
            setweek({ start: moment(week.start).subtract(7, 'days'), end: moment(week.end).subtract(7, 'days') })
        }
    }
    const onNextclick = () => {
        console.log('Next');
        if (monthly == 'Annually') { dispatch(OnNextClick(1)) }
        else if (monthly == 'Monthly') { dispatch(OnNextClick(0)) }
        else if (monthly == 'Weekly') {
            dispatch(OnNextClick(2, moment(week.start).add(7, 'days'), moment(week.end).add(7, 'days')))
            setweek({ start: moment(week.start).add(7, 'days'), end: moment(week.end).add(7, 'days') })
        }
    }
    console.log(moment(headerDate).format('MMM YYYY'));

    const handleStartDateChange = (date) => {
        // console.log(moment(date).format(), "Date")
        setperiod({ ...period, start: date });
        dispatch(OnPrevClick(2, moment(date), moment(period.end)))
    };

    const handleEndDateChange = (date) => {
        // console.log(moment(date).format(), "Date")
        setperiod({ ...period, end: date });
        dispatch(OnPrevClick(2, moment(period.start), moment(date)))
    };
    return (
        <div>
            <div className='flex align_center'>
                {monthly != 'Period' && <button onClick={onPrevclick}><KeyboardArrowLeftIcon /></button>}
                <h3 style={{ margin: '0 10px' }}>
                    {monthly == 'Annually' && headerDate.format('YYYY')}
                    {monthly == 'Monthly' && headerDate.format('YYYY MMM')}
                    {monthly == 'Weekly' && week.start.format('DD.MM.YY') + ' ~ ' + week.end.format('DD.MM.YY')}
                    {monthly == 'Period' &&
                        <>
                            {/* {period.start.format('DD/MM/YY') + ' ~ ' + period.end.format('DD/MM/YY')} */}
                            <MuiPickersUtilsProvider utils={DateFnsUtils}>
                                <div className="flex align_center justify_end header_date">
                                    <DatePicker
                                        margin="normal"
                                        label=""
                                        value={period.start}
                                        onChange={handleStartDateChange}
                                        ref={startDate}
                                        format='dd-MM-yyyy'

                                    />
                                    <DateRangeIcon />
                                    <span>~</span>
                                    <DatePicker
                                        margin="normal"
                                        label=""
                                        value={period.end}
                                        onChange={handleEndDateChange}
                                        format='dd-MM-yyyy'
                                        ref={endDate}
                                    />
                                    <DateRangeIcon onClick={() => endDate.current.onClick()} />
                                </div>
                                {/* </Grid> */}
                            </MuiPickersUtilsProvider>
                        </>
                    }
                </h3>
                {monthly != 'Period' && <button onClick={onNextclick}><KeyboardArrowRightIcon /></button>}
            </div>
        </div>
    )
}

export default HeaderTime
