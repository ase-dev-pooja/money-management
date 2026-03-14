import React, { useContext, useEffect, useState } from 'react'
import { withStyles } from '@material-ui/core/styles';
import Dialog from '@material-ui/core/Dialog';
import MuiDialogContent from '@material-ui/core/DialogContent';
import Typography from '@material-ui/core/Typography';
import AddTransitionForm from "./transition/AddTransitionForm";
import AppBar from '@material-ui/core/AppBar';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import { Context } from './Dashboard';

const DialogContent = withStyles((theme) => ({
    root: {
        padding: theme.spacing(2),
    },
}))(MuiDialogContent);

function TabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div>
            <div p={3}>
                <Typography>{children}</Typography>
            </div>
        </div>
    );
}

function AddTransition(props) {
    // console.log(`open.edit--------------`, open.edit)
    const { open, setOpen } = useContext(Context);
    console.log(`open`, open)
    const [value, setValue] = useState(0);
    const [isIncome, setIsIncome] = useState(true);
    const [transfer, setTransfer] = useState(false);
    useEffect(() => {
        if (open.edit) {
            if (open.edit.transactionType - 1 == 0) {
                setIsIncome(true);
                setTransfer(false);
            } else if (open.edit.transactionType - 1 == 1) {
                setIsIncome(false);
                setTransfer(false);
            } else if (open.edit.transactionType - 1 == 2) {
                setTransfer(true);
            }
            console.log(open.edit.transactionType - 1);
            open.edit && setValue(open.edit.transactionType - 1)
        }
        else {
            setValue(0)
        }
    }, [open.edit])

    const handleChange = (event, newValue) => {
        setValue(newValue);
        if (newValue == 0) {
            setIsIncome(true);
            setTransfer(false);
        } else if (newValue == 1) {
            setIsIncome(false);
            setTransfer(false);
        } else if (newValue == 2) {
            setTransfer(true);
        }
        // console.log(isIncome, 'income')
    };

    const handleClose = () => {
        setOpen({ open: false });
    };
    return (
        <div className="add_trans_sec flex">

            <Dialog onClose={handleClose} aria-labelledby="customized-dialog-title" open={open.open}>
                <AppBar position="static" color="default">
                    <Tabs
                        value={value}
                        onChange={handleChange}
                        variant="scrollable"
                        scrollButtons="on"
                        indicatorColor="primary"
                        textColor="primary"
                        aria-label="scrollable force tabs example"
                    >
                        <Tab label="Income" />
                        <Tab label="Expense" />
                        <Tab label="Transfer" />
                    </Tabs>
                </AppBar>
                <DialogContent dividers>
                    {value == 0 && <TabPanel id={0}>
                        <AddTransitionForm income={isIncome} transfer={transfer} transactionType={value + 1} currentDate={props.currentDate ? props.currentDate : null} />
                    </TabPanel>}
                    {value == 1 && <TabPanel id={1}>
                        <AddTransitionForm income={isIncome} transfer={transfer} transactionType={value + 1} currentDate={props.currentDate ? props.currentDate : null} />
                    </TabPanel>}
                    {value == 2 && <TabPanel id={2}>
                        <AddTransitionForm transfer={transfer} transactionType={value + 1} currentDate={props.currentDate ? props.currentDate : null} />
                    </TabPanel>}
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default AddTransition
