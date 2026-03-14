import React, { useEffect, useState } from 'react'
import { withStyles } from '@material-ui/core/styles';
import Dialog from '@material-ui/core/Dialog';
import MuiDialogContent from '@material-ui/core/DialogContent';
import KeyboardBackspaceIcon from '@material-ui/icons/KeyboardBackspace';
import HighlightOffIcon from '@material-ui/icons/HighlightOff';
import { Link } from 'react-router-dom';
import { Button } from '@material-ui/core';
import { getCategory } from "../../Services";

const DialogContent = withStyles((theme) => ({
    root: {
        padding: theme.spacing(2),
    },
}))(MuiDialogContent);

const Budget = ({ open, setOpen }) => {
    const [expenseCategory, setExpenseCategory] = useState([]);
    const [data, setData] = useState({
        category: '',
        amount: ''
    })
    const [error, setError] = useState({
        category: false,
        amount: false
    });
    useEffect(() => {
        getCategory('category/getAllMainCategory', (res) => {
            // console.log(res.data.result.data.filter(item => item.mainCategoryType == 1), "category");
            if (res.status === 200) {
                setExpenseCategory(res.data?.result.data.filter(item => item.mainCategoryType == 2));
            }
            else {
                console.log(res.message);
            }
        });
    }, []);
    const selectChange = (e) => {
        // console.log(e.target);
        const { name, value } = e.target;
        if (e.target.name != 'amount') {
            if (value == '') {
                // console.log("object")
                setError((error) => ({ ...error, [name]: true }));
            } else {
                setError((error) => ({ ...error, [name]: false }));
            }
        }
        setData(data => ({ ...data, [e.target.name]: e.target.value }));
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        // props.getDailyData();
        const err = { ...error }
        if (data.category == '') {
            err.category = true
        }
        if (data.amount == '') {
            err.amount = true
        }
        console.log(`err`, err)
        setError({ ...err })
        var newTranArray = {
            ...data,
            // transactionType: props.transactionType
        }
        if (err.amount == false && err.category == false) {
            // console.log('in');
            setOpen(false);
            // setAllTransation(newTranArray, set_url, (res) => {
            //     if (res.status === 200) {
            //         console.log(res, 'res')
            //         open.getData();
            //         open.setData && open.setData(date);
            //         const setAll = { ...data }
            //         Object.keys(setAll).forEach(k => { setAll[k] = '' });
            //         setOpen(false);
            //         console.log(`setAll`, setAll)

            //         setData({ ...setAll });
            //     }
            //     else {
            //         console.log(res.message);
            //     }
            // });
        }
    }

    return (
        <div className="add_trans_sec flex">
            <Dialog onClose={() => setOpen(false)} className='add_bud' aria-labelledby="customized-dialog-title" open={open}>
                <DialogContent dividers>
                    <h2>Add Budget</h2>
                    <form className="income_form budget" onSubmit={handleSubmit}>
                        <div className="form_group flex">
                            <label>Category</label>
                            <div className="validate_div">
                                <select value={data.category} onChange={selectChange} name="category" >
                                    <option value=""></option>
                                    {
                                        expenseCategory.map(item => <option key={item._id} value={item._id}>{item.mainCategoryName}</option>)
                                    }
                                </select>
                                {
                                    error.category ? <span className="error">Please Select Category</span> : ''
                                }
                            </div>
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
                        <div className="form_group flex align_center justify_end">
                            <Button onClick={() => setOpen(false)} className="primary-btn">
                                cancel
                            </Button>
                            <input type="submit" className="secondary-btn " value={'Save'} />
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    )
}
function AddBudget() {
    const [open, setOpen] = useState(false)
    return (
        <>
            <div className='flex space_between'>
                <Link to="/trans?tab=4"><KeyboardBackspaceIcon /> Budget</Link>
                <Button variant="outlined" color="primary" onClick={() => setOpen(true)}>Add budget</Button>
            </div>
            <Budget open={open} setOpen={setOpen} />
        </>
    )
}

export default AddBudget
