import React, { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { postSubscription } from '../../API/SubscriptionsApi';
import { useTranslation } from 'react-i18next';

const CreateSubscriptionForm = () => {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const [userId, setUserId] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const formData = {
        user_id: userId,
        start_date: startDate,
        end_date: endDate,
    };

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleOk = () => {
        createEntity();
        handleClose();
    };

    const handleClose = () => {
        setOpen(false);
    };

    const createEntity = () => {
        postSubscription(formData);
    };

    return (
        <div>
            <button className="btn btn-success my-2 my-sm-0" onClick={handleClickOpen}>
                {t('add')}
            </button>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>{t('createSubscription')}</DialogTitle>
                <DialogContent>
                    <TextField
                        key="UserId"
                        autoFocus
                        margin="dense"
                        id="UserId"
                        name="UserId"
                        label={t('userId')}
                        fullWidth
                        variant="standard"
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                    />

                    <TextField
                        key="StartDate"
                        autoFocus
                        margin="dense"
                        id="StartDate"
                        name="StartDate"
                        label={t('startDate')}
                        type="datetime-local"
                        fullWidth
                        variant="standard"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        InputLabelProps={{
                            shrink: true,
                        }}
                    />

                    <TextField
                        key="EndDate"
                        autoFocus
                        margin="dense"
                        id="EndDate"
                        name="EndDate"
                        label={t('endDate')}
                        type="datetime-local"
                        fullWidth
                        variant="standard"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        InputLabelProps={{
                            shrink: true,
                        }}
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

export default CreateSubscriptionForm;