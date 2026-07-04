import React, { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { putTransaction } from '../../API/TransactionsApi';
import { useTranslation } from 'react-i18next';

const UpdateTransactionForm = ({ transaction }) => {
    const [open, setOpen] = useState(false);
    const { t } = useTranslation();
    const [id, setId] = useState(transaction.id);
    const [userId, setUserId] = useState(transaction.user_id);
    const [orderId, setOrderId] = useState(transaction.order_id);
    const [amount, setAmount] = useState(transaction.amount);
    const [currency, setCurrency] = useState(transaction.currency);
    const [status, setStatus] = useState(transaction.status);
    const [description, setDescription] = useState(transaction.description);
    const [card, setCard] = useState(transaction.card);

    const formData = {
        user_id: userId,
        order_id: orderId,
        amount: amount,
        currency: currency,
        status: status,
        description: description,
        card: card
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
        putTransaction(formData, id);
    };

    return (
        <div>
            <button className="btn btn-primary btn-sm mr-2" onClick={handleClickOpen}>
                {t('edit')}
            </button>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>{t('editTransaction')}</DialogTitle>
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
                        type="number"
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

export default UpdateTransactionForm;