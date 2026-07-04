import React, { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { postTransaction } from '../../API/TransactionsApi';
import { useTranslation } from 'react-i18next';

const CreateTransactionForm = () => {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const [userId, setUserId] = useState('');
    const [orderId, setOrderId] = useState('');
    const [amount, setAmount] = useState('');
    const [currency, setCurrency] = useState('');
    const [status, setStatus] = useState('');
    const [description, setDescription] = useState('');
    const [card, setCard] = useState('');
    //const [card, setCard] = useState('4242424242424242');

    const formData = {
        user_id: userId,
        order_id: orderId,
        amount: amount,
        currency: currency,
        status: status,
        description: description,
        card: card,
    };

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleOk = () => {
        postEntity();
        handleClose();
    };

    const handleClose = () => {
        setOpen(false);
    };

    const postEntity = () => {
        postTransaction(formData);
    };

    return (
        <div>
            <button className="btn btn-success my-2 my-sm-0" onClick={handleClickOpen}>
                {t('add')}
            </button>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>{t('createTransaction')}</DialogTitle>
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
                        key="OrderId"
                        autoFocus
                        margin="dense"
                        id="OrderId"
                        name="OrderId"
                        label={t('orderId')}
                        fullWidth
                        variant="standard"
                        value={orderId}
                        onChange={(e) => setOrderId(e.target.value)}
                    />

                    <TextField
                        key="Amount"
                        autoFocus
                        margin="dense"
                        id="Amount"
                        name="Amount"
                        label={t('amount')}
                        fullWidth
                        variant="standard"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />

                    <TextField
                        key="Currency"
                        autoFocus
                        margin="dense"
                        id="Currency"
                        name="Currency"
                        label={t('currency')}
                        fullWidth
                        variant="standard"
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                    />

                    <TextField
                        key="Status"
                        autoFocus
                        margin="dense"
                        id="Status"
                        name="Status"
                        label={t('status')}
                        fullWidth
                        variant="standard"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    />

                    <TextField
                        key="Description"
                        autoFocus
                        margin="dense"
                        id="Description"
                        name="Description"
                        label={t('description')}
                        fullWidth
                        variant="standard"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <TextField
                        key="Card"
                        autoFocus
                        margin="dense"
                        id="Card"
                        name="Card"
                        label={t('card')}
                        fullWidth
                        variant="standard"
                        value={card}
                        onChange={(e) => setCard(e.target.value)}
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

export default CreateTransactionForm;