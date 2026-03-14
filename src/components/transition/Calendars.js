import React, { useContext, useEffect, useRef, useState } from 'react'
import FullCalendar from '@fullcalendar/react' // must go before plugins
import dayGridPlugin from '@fullcalendar/daygrid' // a plugin!
import timeGridPlugin from '@fullcalendar/daygrid' // a plugin!
import interactionPlugin from '@fullcalendar/interaction'
import { getAllTransactionBySwitch, successToast, errorToast } from '../../Services';
import { useSelector } from 'react-redux'
import moment from 'moment';
import Dialog from '@material-ui/core/Dialog';
import Button from '@material-ui/core/Button';
import MuiDialogTitle from '@material-ui/core/DialogTitle';
import MuiDialogContent from '@material-ui/core/DialogContent';
import MuiDialogActions from '@material-ui/core/DialogActions';
import IconButton from '@material-ui/core/IconButton';
import CloseIcon from '@material-ui/icons/Close';
import Typography from '@material-ui/core/Typography';
import AddTransition from "../AddTransition";
import { withStyles } from '@material-ui/core/styles';
import KeyboardArrowRightIcon from '@material-ui/icons/KeyboardArrowRight';
import KeyboardArrowLeftIcon from '@material-ui/icons/KeyboardArrowLeft';
import HighlightOffIcon from '@material-ui/icons/HighlightOff';
import { Context } from '../Dashboard';
import DataList from '../DataList';

const DialogContent = withStyles((theme) => ({
    root: {
        padding: theme.spacing(2),
    },
}))(MuiDialogContent);

const DialogActions = withStyles((theme) => ({
    root: {
        margin: 0,
        padding: theme.spacing(1),
    },
}))(MuiDialogActions);

function Calendars(props) {
    // const headerDate = useSelector(state => state.headerDate)
    const { setOpen } = useContext(Context)
    const { headerDate, getDailyData } = props
    const [calendarTransitionData, setcalendarTransitionData] = useState([]);
    const [eventData, setEventData] = useState([]);
    const [allData, setAllData] = useState([]);
    const [currentDate, setCurrentDate] = useState();
    const cal = useRef();

    const [openDate, setOpenDate] = React.useState(false);
    const handleClickOpen = (e) => {
        const url = 'transaction/getTransactionByDate';
        setCurrentDate(e.startStr ? e.startStr : e.event.startStr);
        const val = {
            selectedDate: e.startStr ? e.startStr : e.event.startStr
        }
        // console.log(e.startStr, "event", calendarTransitionData.filter((item) => e.startStr == moment(item.start).format('YYYY-MM-DD')));
        getAllTransactionBySwitch(val, url, (res) => {
            console.log(res.data.result.data, "asdxsz");
            setEventData(res.data.result.data);
            if (res.status === 200) {
                // successToast('Login successfully');
            }
            else {
                errorToast(res.message);
            }
        })
        setOpenDate(true);
        // console.log(eventData, "awdd>>", e.event.startStr)
    };
    const handleCloseCl = () => {
        setOpenDate(false);
    };

    useEffect(() => {
        const newevent = []
        console.log(`props.calendarData`, props.calendarData)
        props.calendarData?.map(item => item.data?.map((event) => {
            newevent.push({
                id: event._id,
                start: event.transactionTime,
                end: event.transactionTime,
                title: event.amount
            })
        }))
        setcalendarTransitionData((old) => newevent);
        setAllData(props.calendarData);
    }, [props])
    useEffect(() => {
        cal.current.getApi().gotoDate(moment(headerDate).format('YYYY-MM-DD'));
        getApiData(currentDate);
    }, [headerDate, currentDate])

    const getApiData = (date) => {
        console.log(`date`, date)
        const url = 'transaction/getTransactionByDate';
        const val = {
            selectedDate: date
        }
        // console.log(e.startStr, "event", calendarTransitionData.filter((item) => e.startStr == moment(item.start).format('YYYY-MM-DD')));
        getAllTransactionBySwitch(val, url, (res) => {
            console.log(res.data?.result.data, "asdxsz");
            setEventData(res.data?.result.data);
            if (res.status === 200) {
                // successToast('Login successfully');
            }
            else {
                // errorToast(res.message);
            }
        })
    }

    const nextDate = () => {
        setCurrentDate(moment(currentDate).add(1, 'days').format('YYYY-MM-DD'));
    }

    const prevDate = () => {
        setCurrentDate(moment(currentDate).add(-1, 'days').format('YYYY-MM-DD'));
    }
    // console.log(`newevent`, calendarTransitionData, eventData, allData);
    return (

        <>
            <FullCalendar
                ref={cal}
                customButtons={{
                    myCustomButton1: {
                        text: 'prev',
                        click: function () {
                            cal.current.getApi().prev();
                        },
                    },
                    myCustomButton2: {
                        text: 'next',
                        click: function () {
                            cal.current.getApi().next();
                        },
                    }
                }}
                plugins={[dayGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                headerToolbar=''
                editable={true}
                selectable={true}
                selectMirror={true}
                dayMaxEvents={true}
                eventDisplay={'block'}
                eventBackgroundColor={'transparent'}
                eventTextColor={'blue'}
                eventBorderColor={'transparent'}
                displayEventTime={false}
                events={calendarTransitionData}
                select={handleClickOpen}
                eventClick={handleClickOpen}
            // headerToolbar={{
            //     start: 'title', // will normally be on the left. if RTL, will be on the right
            //     center: 'today myCustomButton1 myCustomButton2',
            //     end: 'prev,next', // will normally be on the right. if RTL, will be on the left
            // }}
            />
            <div className="add_trans_sec flex">
                <Dialog onClose={handleCloseCl} aria-labelledby="customized-dialog-title" open={openDate} className="transition_list">
                    <div className="next_prev">
                        <button onClick={prevDate}><KeyboardArrowLeftIcon /></button>
                        <button onClick={nextDate}><KeyboardArrowRightIcon /></button>
                    </div>
                    <button onClick={handleCloseCl} className="close_btn"><HighlightOffIcon /></button>
                    <DialogContent dividers>
                        {/* {eventData._id} */}
                        {/* <div className="clander_date">
                            <table className='trans_table'>
                                <thead>
                                    <tr>
                                        <th colSpan='4'><b>{moment(currentDate).format('DD')}</b><span className="daily_day">{moment(currentDate).format('ddd')}</span><span>{moment(currentDate).format('YYYY.MM')}</span></th>
                                        {/* <th className="total_income">{item.totalIncome}</th>
                                            <th className="total_expense">{item.totalExpense}</th> 

                                    </tr>
                                </thead>
                                {eventData?.map((item) =>
                                    <>
                                        <tbody>
                                            {
                                                item.data?.map(element =>
                                                    <tr>
                                                        <td>{'category' in element ?
                                                            element.category?.mainCategoryName
                                                            : 'Transfer'
                                                        }</td>
                                                        <td><span className="tr_note">{element.note}</span>{'account' in element ?
                                                            element.account?.accountGroupName
                                                            : element.from.accountGroupName + ' -> ' + element.to.accountGroupName
                                                        }</td>
                                                        <td></td>
                                                        <td className={
                                                            element.transactionType == 3 ?
                                                                'total_transfer'
                                                                : element.transactionType == 1 ? 'total_income' : 'total_expense'}>{element?.amount}</td>
                                                    </tr>
                                                )
                                            }
                                        </tbody>
                                        <tfoot>
                                            <tr>
                                                <td colSpan="2"><span className="total_label">Total :</span></td>
                                                <td className="total_income">{item.totalIncome}</td>
                                                <td className="total_expense">{item.totalExpense}</td>
                                            </tr>
                                        </tfoot>
                                    </>
                                )}
                            </table>
                        </div> */}
                        <div className="clander_date">
                            {eventData.length != 0 ?
                                <DataList dataList={eventData} headerDate={headerDate} calendarData={getApiData} />
                                :
                                <>
                                    <table className='trans_table'>
                                        <thead>
                                            <tr>
                                                <th colSpan='4'><b>{moment(currentDate).format('DD')}</b><span className="daily_day">{moment(currentDate).format('ddd')}</span><span>{moment(currentDate).format('YYYY.MM')}</span></th>
                                            </tr>
                                        </thead>
                                    </table>
                                </>
                            }
                        </div>
                    </DialogContent>
                    <DialogActions>
                        <Button variant="outlined" color="primary" onClick={() => setOpen({ open: true, setData: getApiData })}>
                            Add Transition
                        </Button>
                        <AddTransition currentDate={currentDate} />
                    </DialogActions>
                </Dialog>
            </div>
        </>
    )
}

export default Calendars
