import React, { useEffect, useState, useRef, useContext } from 'react';
import 'date-fns';
import Grid from '@material-ui/core/Grid';
import DateFnsUtils from '@date-io/date-fns';
import Button from '@material-ui/core/Button';
import { MuiPickersUtilsProvider, TimePicker, DatePicker } from '@material-ui/pickers';
import { getCategory, getAccount, setAllTransation, getAllTransactionBySwitch } from "../../Services";
import moment from "moment";
import { Context } from '../Dashboard';

function AddTransitionForm(props) {
    const { open, setOpen } = useContext(Context);
    // console.log(`open.edit`, open)
    const cat_url = 'category/getAllMainCategory';
    const acc_url = 'accounts/getAllAccounts';
    const set_url = 'transaction/addTransaction';
    const edit_url = 'transaction/editTransaction';
    const [displayCategory, setDisplayCategory] = useState({
        show: false,
        incomeCategory: [],
        expenseCategory: []
    });
    const [displayAccount, setDisplayAccount] = useState({
        show: false,
        accountType: []
    });
    const [error, setError] = useState(props.transactionType != 3
        ? {
            account: false,
            category: false,
            amount: false
        }
        : {
            from: false,
            to: false,
            amount: false
        });
    const [date, setDate] = useState(props.currentDate ? props.currentDate : moment());
    const [data, setData] = useState(props.transactionType != 3
        ? {
            transactionTime: date,
            account: '',
            category: '',
            amount: '',
            note: ''
        }
        : {
            transactionTime: date,
            from: '',
            to: '',
            amount: '',
            note: ''
        })

    useEffect(() => {
        console.log(`open.edit`, open.edit)
        if (open.edit) {
            setDate(open.edit.transactionTime)
            const edit = props.transactionType != 3 || open.edit.transactionType != 3
                ? {
                    transactionTime: open.edit.transactionTime,
                    account: open.edit.account._id,
                    category: open.edit.category._id,
                    amount: open.edit.amount,
                    note: open.edit.note
                }
                : {
                    transactionTime: open.edit.transactionTime,
                    from: open.edit.from?._id,
                    to: open.edit.to?._id,
                    amount: open.edit.amount,
                    note: open.edit.note
                }
            // console.log(`edit`, edit)

            if (props.transactionType !== open.edit?.transactionType) {
                if (props.transactionType != 3) {
                    edit.category = ''
                } else {
                    edit.to = ''; edit.from = ''
                }
            }
            else {
                // setData((data) => (
                //     props.transactionType != 3
                //         ? {
                //             ...data,
                //             transactionTime: open.edit?.transactionTime,
                //             account: open.edit?.account._id,
                //             category: open.edit?.category._id,
                //             amount: open.edit?.amount,
                //             note: open.edit?.note
                //         }
                //         : {
                //             ...data,
                //             transactionTime: open.edit?.transactionTime,
                //             from: open.edit?.from._id,
                //             to: open.edit?.to._id,
                //             amount: open.edit?.amount,
                //             note: open.edit?.note
                //         }
                // ))
            }
            setData({ ...edit })
        }
    }, [open.edit, props.transactionType])
    console.log(`data`, data)
    // useEffect(() => {
    //     // debugger;
    //     console.log(`props.transitionType,open.edit.transactionType`, props.transactionType, open.edit?.transactionType, data)
    //     if (props.transactionType !== open.edit?.transactionType) {
    //         console.log('*****************************');
    //         props.transactionType != 3
    //             ? setData({ ...data, category: '' })
    //             : setData({ ...data, to: '' })
    //     }
    //     else {
    //         console.log('-------------------------------');
    //         setData((data) => (
    //             props.transactionType != 3
    //                 ? {
    //                     ...data,
    //                     transactionTime: open.edit?.transactionTime,
    //                     account: open.edit?.account._id,
    //                     category: open.edit?.category._id,
    //                     amount: open.edit?.amount,
    //                     note: open.edit?.note
    //                 }
    //                 : {
    //                     ...data,
    //                     transactionTime: open.edit?.transactionTime,
    //                     from: open.edit?.from._id,
    //                     to: open.edit?.to._id,
    //                     amount: open.edit?.amount,
    //                     note: open.edit?.note
    //                 }
    //         ))
    //     }
    // }, [props.transactionType])
    // console.log(`data`, data)

    const noteRef = useRef(data.note);

    const handleSubmit = (e) => {
        e.preventDefault();
        // props.getDailyData();
        const err = { ...error }
        if (props.transactionType != 3) {
            if (data.account == '') {
                err.account = true
            }
            if (data.category == '') {
                err.category = true
            }
        } else {
            if (data.from == '') {
                err.from = true
            }
            if (data.to == '') {
                err.to = true
            }
        }
        if (data.amount == '') {
            err.amount = true
        }
        console.log(`err`, err)
        setError({ ...err })
        var newTranArray = {
            ...data,
            transactionType: props.transactionType
        }
        if ((err.account == false && err.category == false) || (err.from == false && err.to == false) && err.amount == false) {
            console.log('in');
            setAllTransation(newTranArray, set_url, (res) => {
                if (res.status === 200) {
                    console.log(res, 'res')
                    open.getData();
                    open.setData && open.setData(date);
                    const setAll = { ...data }
                    Object.keys(setAll).forEach(k => { setAll[k] = '' });
                    setOpen({ open: false });
                    console.log(`setAll`, setAll)

                    setData({ ...setAll });
                }
                else {
                    console.log(res.message);
                }
            });

        }

    }
    // console.log(error, "error");

    const editTransaction = (e) => {
        e.preventDefault();
        // props.getDailyData();
        console.log(data, "data")
        const err = { ...error }
        if (props.transactionType != 3) {
            if (data.account == '') {
                err.account = true
            }
            if (data.category == '') {
                err.category = true
            }
        } else {
            if (data.from == '') {
                err.from = true
            }
            if (data.to == '') {
                err.to = true
            }
        }
        if (data.amount == '') {
            err.amount = true
        }
        console.log(`editerr`, err)
        setError({ ...err })
        var newTranArray = {
            ...data,
            transactionType: props.transactionType,
            _id: open.edit._id,
        }
        if ((props.transactionType != 3)) {
            // console.log('in');
            if (err.account == false && err.category == false && err.amount == false) {
                setAllTransation(newTranArray, edit_url, (res) => {
                    if (res.status === 200) {
                        // console.log(res, 'editres')
                        open.getData();
                        open.setData && open.setData();
                        const setAll = { ...data }
                        Object.keys(setAll).forEach(k => { setAll[k] = '' });
                        setOpen({ open: false, edit: null });
                        // console.log(`setAll`, setAll)

                        setData({ ...setAll });
                    }
                    else {
                        console.log(res.message);
                    }
                });
            }
        }
        else {
            if (err.from == false && err.to == false && err.amount == false) {
                setAllTransation(newTranArray, edit_url, (res) => {
                    if (res.status === 200) {
                        // console.log(res, 'editres')
                        open.getData();
                        open.setData && open.setData();
                        const setAll = { ...data }
                        Object.keys(setAll).forEach(k => { setAll[k] = '' });
                        setOpen({ open: false, edit: null });
                        // console.log(`setAll`, setAll)

                        setData({ ...setAll });
                    }
                    else {
                        console.log(res.message);
                    }
                });
            }
        }
    }

    const handleDateChange = (date) => {
        // console.log(moment(date).format(), "Date")
        setDate(moment(date).format());
        setData({ ...data, transactionTime: moment(date).format() });
    };

    useEffect(() => {
        getCategory(cat_url, (res) => {
            // console.log(res.data.result.data.filter(item => item.mainCategoryType == 1), "category");
            if (res.status === 200) {
                const incomeCategory = res.data?.result.data.filter(item => item.mainCategoryType == 1);
                const expenseCategory = res.data?.result.data.filter(item => item.mainCategoryType == 2);
                setDisplayCategory({ ...displayCategory, incomeCategory: incomeCategory, expenseCategory: expenseCategory });
            }
            else {
                console.log(res.message);
            }
        });
        getAccount(acc_url, (res) => {
            // console.log(res);
            if (res.status === 200) {
                setDisplayAccount({ ...displayAccount, accountType: res.data.result.data });
            }
            else {
                console.log(res.message);
            }
        });
        noteRef.current.value = data.note;
        // props.getDailyData();
    }, []);

    const selectChange = (e) => {
        console.log(e.target);
        const { name, value } = e.target;
        if (e.target.name != 'amount') {
            if (value == '') {
                console.log("object")
                setError((error) => ({ ...error, [name]: true }));
            } else {
                setError((error) => ({ ...error, [name]: false }));
            }
        }
        setData(data => ({ ...data, [e.target.name]: e.target.value }));
    }
    const deleteTans = () => {
        console.log(`open.edit._id`, open.edit._id)
        const val = {
            transaction_id: open.edit._id
        }
        const url = 'transaction/removeTransaction';
        getAllTransactionBySwitch(val, url, (res) => {
            console.log(res, 'res');
            if (res.status === 200) {
                // successToast('Login successfully');
            }
            else {
                console.log('error');
            }
        })
        open.getData();
        setOpen({ open: false, edit: null })
    }
    console.log(`data----------->>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>`, data)
    return (
        <div>
            <form className="income_form" onSubmit={open.edit ? editTransaction : handleSubmit}>
                {
                    !props.transfer ?
                        <>
                            <div className="form_group flex">
                                <label>Date :</label>
                                <MuiPickersUtilsProvider utils={DateFnsUtils}>
                                    <Grid container className='' justify="space-around">
                                        <DatePicker
                                            margin="normal"
                                            label=""
                                            value={date}
                                            onChange={handleDateChange}
                                        />
                                        <TimePicker
                                            margin="normal"
                                            label=""
                                            value={date}
                                            onChange={handleDateChange}
                                            KeyboardButtonProps={{ 'aria-label': 'Select time', }}
                                        />
                                    </Grid>
                                </MuiPickersUtilsProvider>
                            </div>
                            <div className="form_group flex">
                                <label>Account :</label>
                                <div className="validate_div">
                                    <select value={data.account} onChange={selectChange} name="account">
                                        <option value=""></option>
                                        {displayAccount.accountType.map(item => <option key={item._id} value={item._id}>{item.accountGroupName}</option>)}
                                    </select>
                                    {
                                        error.account ? <span className="error">Please Select Account type</span> : ''
                                    }

                                </div>
                                {/* onBlur={() => setDisplayAccount({ ...displayAccount, show: false })} onFocusOut={() => setDisplayAccount({ ...displayAccount, show: false })} */}
                            </div>
                            <div className="form_group flex">
                                <label>Category</label>
                                <div className="validate_div">
                                    <select value={data.category} onChange={selectChange} name="category" >
                                        <option value=""></option>
                                        {props.income ?
                                            displayCategory.incomeCategory.map(item => <option key={item._id} value={item._id}>{item.mainCategoryName}</option>)
                                            :
                                            displayCategory.expenseCategory.map(item => <option key={item._id} value={item._id}>{item.mainCategoryName}</option>)
                                        }
                                    </select>
                                    {
                                        error.category ? <span className="error">Please Select Category</span> : ''
                                    }
                                </div>
                                {/* <input type="text" onFocus={handleCategoryFocus} ref={categoryRef} /> */}
                                {/* onBlur={() => setDisplayCategory({ ...displayCategory, show: false })} onFocusOut={() => setDisplayCategory({ ...displayCategory, show: false })} */}
                            </div>
                            <div className="form_group flex">
                                <label>Amount :</label>
                                <div className="validate_div">
                                    <input type="number" name="amount" value={data.amount} onChange={selectChange} />
                                    {
                                        error.amount ? <span className="error">Amount is required</span> : ''
                                    }
                                </div>
                            </div>
                            <div className="form_group flex">
                                <label>Note :</label>
                                <input type="text" name="note" ref={noteRef} value={data.note} onChange={selectChange} />
                                {/* <span>{errors.note?.type === 'required' && "Note is required"}</span> */}
                            </div>
                            <div className="form_group flex align_center justify_end">
                                <Button onClick={() => setOpen({ open: false, edit: null })} className="primary-btn">
                                    cancel
                                </Button>
                                {
                                    open.edit &&
                                    <Button onClick={deleteTans} className="primary">
                                        Delete
                                    </Button>

                                }
                                <input type="submit" className="secondary-btn " value={open.edit ? 'Edit' : 'Save'} />
                            </div>
                        </>
                        :
                        <>
                            <div className="form_group flex">
                                <label>Date :</label>
                                <MuiPickersUtilsProvider utils={DateFnsUtils}>
                                    <Grid container className='' justify="space-around">
                                        <DatePicker
                                            margin="normal"
                                            label=""
                                            value={date}
                                            onChange={handleDateChange}
                                        />
                                        <TimePicker
                                            margin="normal"
                                            label=""
                                            value={date}
                                            onChange={handleDateChange}
                                            KeyboardButtonProps={{ 'aria-label': 'Select time', }}
                                        />
                                    </Grid>
                                </MuiPickersUtilsProvider>
                                {/* <input type="text" /> */}
                            </div>
                            <div className="form_group flex">
                                <label>From :</label>
                                <div className="validate_div">
                                    <select name="" value={data.from} onChange={selectChange} name="from">
                                        <option value=""></option>
                                        {displayAccount.accountType.map(item => <option key={item._id} value={item._id}>{item.accountGroupName}</option>)}
                                    </select>
                                    {error.from ? <span class="error">Please Select Account From type</span> : ''}
                                </div>
                            </div>
                            <div className="form_group flex">
                                <label>To</label>
                                <div className="validate_div">
                                    <select value={data.to} onChange={selectChange} name="to" >
                                        <option value=""></option>
                                        {displayAccount.accountType.map(item => <option key={item._id} value={item._id}>{item.accountGroupName}</option>)}
                                    </select>
                                    {error.to ? <span class="error">Please Select Account To type</span> : ''}
                                </div>
                            </div>
                            <div className="form_group flex">
                                <label>Amount :</label>
                                <div className="validate_div">
                                    <input type="number" name="amount" value={data.amount} onChange={selectChange} />
                                    {error.amount ? <span class="error">Amount is required</span> : ''}
                                </div>
                            </div>
                            <div className="form_group flex">
                                <label>Note :</label>
                                <input type="text" name="note" ref={noteRef} value={data.note} onChange={selectChange} />
                            </div>
                            <div className="form_group flex align_center justify_end">
                                <Button onClick={() => setOpen({ open: false, edit: null })} className="primary-btn">
                                    cancel
                                </Button>
                                {
                                    open.edit &&
                                    <Button onClick={deleteTans} className="primary">
                                        Delete
                                    </Button>

                                }
                                <input type="submit" className="secondary-btn" value={open.edit ? 'Edit' : 'Save'} />
                            </div>
                        </>
                }
            </form>
        </div >
    )
}

export default AddTransitionForm
