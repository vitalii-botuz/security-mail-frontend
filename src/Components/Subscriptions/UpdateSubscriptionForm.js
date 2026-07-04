import React, { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { putSubscription } from '../../API/SubscriptionsApi';
import { useTranslation } from 'react-i18next';

const UpdateSubscriptionForm = ({ subscription }) => {
    const [open, setOpen] = useState(false);
    const { t } = useTranslation();
    const [startDate, setStartDate] = useState(subscription.start_date);
    const [endDate, setEndDate] = useState(subscription.end_date);

    const formData = {
        start_date: startDate,
        end_date: endDate
    };

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleOk = () => {
        updateEntity();
        handleClose();
    };

    const handleClose = () => {
        setOpen(false);
    };

    const updateEntity = () => {
        putSubscription(formData, subscription.id);
    };

    return (
        <div>
            <button className="btn btn-primary btn-sm mr-2" onClick={handleClickOpen}>
                {t('edit')}
            </button>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>  {t('edit')}</DialogTitle>
                <DialogContent>
                    <TextField
                        key="Start Date"
                        autoFocus
                        margin="dense"
                        id="Start Date"
                        name="Start Date"
                        label={t('startDate')}
                        fullWidth
                        variant="standard"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                    />

                    <TextField
                        key="End Date"
                        autoFocus
                        margin="dense"
                        id="End Date"
                        name="End Date"
                        label={t('endDate')}
                        fullWidth
                        variant="standard"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>{t('cancel')}</Button>
                    <Button onClick={handleOk}>{t('ok')}</Button>
                </DialogActions>
            </Dialog>
        </div>
    );
};

export default UpdateSubscriptionForm;