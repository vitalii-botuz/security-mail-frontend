import React, { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { postUser } from '../../API/UserApi';
import { useTranslation } from 'react-i18next';

const CreateUserForm = () => {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [avatar, setAvatar] = useState('');
    const [status, setStatus] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [age, setAge] = useState();
    const [gender, setGender] = useState('');
    const [address, setAddress] = useState('');
    const [phone, setPhone] = useState('');

    const formData = {
        email: email,
        username: username,
        password: password,
        avatar: avatar,
        status: status,
        first_name: firstName,
        last_name: lastName,
        gender: gender,
        address: address,
        phone_number: phone,
        age: age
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
        postUser(formData);
    };

    return (
        <div>
            <button className="btn btn-success my-2 my-sm-0" onClick={handleClickOpen}>
                {t('add')}
            </button>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>{t('registration')}</DialogTitle>
                <DialogContent>
                    <TextField
                        key="Email"
                        autoFocus
                        margin="dense"
                        id="Email"
                        name="Email"
                        label={t('email')}
                        fullWidth
                        variant="standard"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <TextField
                        key="Username"
                        autoFocus
                        margin="dense"
                        id="Username"
                        name="Username"
                        label={t('username')}
                        fullWidth
                        variant="standard"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <TextField
                        key="Password"
                        autoFocus
                        margin="dense"
                        id="Password"
                        name="Password"
                        label={t('password')}
                        fullWidth
                        variant="standard"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <TextField
                        key="Avatar"
                        autoFocus
                        margin="dense"
                        id="Avatar"
                        name="Avatar"
                        label={t('avatar')}
                        fullWidth
                        variant="standard"
                        value={avatar}
                        onChange={(e) => setAvatar(e.target.value)}
                    />

                    <TextField
                        key="status"
                        autoFocus
                        margin="dense"
                        id="status"
                        name="status"
                        label={t('status')}
                        fullWidth
                        variant="standard"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    />

                    <TextField
                        key="First Name"
                        autoFocus
                        margin="dense"
                        id="First Name"
                        name="First Name"
                        label={t('firstName')}
                        fullWidth
                        variant="standard"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />

                    <TextField
                        key="Last Name"
                        autoFocus
                        margin="dense"
                        id="Last Name"
                        name="Last Name"
                        label={t('lastName')}
                        fullWidth
                        variant="standard"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />

                    <TextField
                        key="Age"
                        autoFocus
                        margin="dense"
                        id="Age"
                        name="Age"
                        label={t('age')}
                        fullWidth
                        type="number"
                        variant="standard"
                        value={age}
                        onChange={(e) => setAge(parseInt(e.target.value, 10))}
                    />

                    <TextField
                        key="Gender"
                        autoFocus
                        margin="dense"
                        id="Gender"
                        name="Gender"
                        label={t('gender')}
                        fullWidth
                        variant="standard"
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                    />

                    <TextField
                        key="Address"
                        autoFocus
                        margin="dense"
                        id="Address"
                        name="Address"
                        label={t('address')}
                        fullWidth
                        variant="standard"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                    />

                    <TextField
                        key="Phone"
                        autoFocus
                        margin="dense"
                        id="Phone"
                        name="Phone"
                        label={t('phone')}
                        fullWidth
                        variant="standard"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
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

export default CreateUserForm;