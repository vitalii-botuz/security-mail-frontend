import React, { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { useTranslation } from 'react-i18next';
import {passPayment} from '../../API/TransactionsApi'

const PassPaymentForm = () => {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const [amount, setAmount] = useState('50');
    const [currency, setCurrency] = useState('USD');
    const [description, setDescription] = useState('');
    const [card, setCard] = useState('');
    const [cardExpMonth, setCardExpMonth] = useState('');
    const [cardExpYear, setCardExpYear] = useState('');

    const formData = {
        user_id: localStorage.getItem('id'),
        amount: parseFloat(amount),
        currency: currency,
        description: description,
        card: card,
        card_exp_month: cardExpMonth,
        card_exp_year: cardExpYear
    };

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleOk = async () => {
        await createEntity();
        handleClose();
    };

    const handleClose = () => {
        setOpen(false);
    };

    const createEntity = async () => {
        try {
            const response = await passPayment(formData);
            if (response.success) {
                alert(response.message);
            } else {
                alert(response.message);
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        <div>
            <button className="btn btn-success my-2 my-sm-0" onClick={handleClickOpen}>
                {t('buySubscription')}
            </button>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>{t('paymentForm')}</DialogTitle>
                <DialogContent>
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

                    <TextField
                        key="CardExpMonth"
                        autoFocus
                        margin="dense"
                        id="CardExpMonth"
                        name="CardExpMonth"
                        label={t('cardExpMonth')}
                        fullWidth
                        variant="standard"
                        value={cardExpMonth}
                        onChange={(e) => setCardExpMonth(e.target.value)}
                    />

                    <TextField
                        key="CardExpYear"
                        autoFocus
                        margin="dense"
                        id="CardExpYear"
                        name="CardExpYear"
                        label={t('cardExpYear')}
                        fullWidth
                        variant="standard"
                        value={cardExpYear}
                        onChange={(e) => setCardExpYear(e.target.value)}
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

export default PassPaymentForm;