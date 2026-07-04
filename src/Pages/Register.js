import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Link from '@mui/material/Link';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { useState } from 'react';
import { postUser } from '../API/UserApi';
import { useNavigate } from 'react-router-dom';
import { LOGIN } from '../Utils/consts';
import { useTranslation } from 'react-i18next';

const Register = () => {
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [avatar, setAvatar] = useState('');
    const [status, setStatus] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [gender, setGender] = useState('');
    const [address, setAddress] = useState('');
    const [phone, setPhone] = useState('');
    const [age, setAge] = useState('');

    const navigation = useNavigate();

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
        age: age,
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        postUser(formData);
        navigation(LOGIN);
    };

    return (
        <Container component="main" maxWidth="xs">
            <Box
                sx={{
                    marginTop: 8,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                }}
            >
                <Typography component="h1" variant="h5">
                    {t('signUp')}
                </Typography>
                <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 3 }}>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                autoComplete="given-name"
                                name="Email"
                                required
                                fullWidth
                                id="Email"
                                label={t('email')}
                                autoFocus
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                autoComplete="given-name"
                                name="Username"
                                required
                                fullWidth
                                id="Username"
                                label={t('username')}
                                autoFocus
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                required
                                fullWidth
                                id="Password"
                                label={t('password')}
                                name="Password"
                                autoComplete="family-name"
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                id="Avatar"
                                label={t('avatar')}
                                name="Avatar"
                                autoComplete="Avatar"
                                onChange={(e) => setAvatar(e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                name="Status"
                                label={t('status')}
                                type="Status"
                                id="Status"
                                autoComplete="new-password"
                                onChange={(e) => setStatus(e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                required
                                fullWidth
                                name="First Name"
                                label={t('firstName')}
                                type="First Name"
                                id="First Name"
                                autoComplete="new-password"
                                onChange={(e) => setFirstName(e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                required
                                fullWidth
                                name="Last Name"
                                label={t('lastName')}
                                type="Last Name"
                                id="Last Name"
                                autoComplete="new-password"
                                onChange={(e) => setLastName(e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                required
                                fullWidth
                                name="Gender"
                                label={t('gender')}
                                type="Gender"
                                id="Gender"
                                autoComplete="new-password"
                                onChange={(e) => setGender(e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                required
                                fullWidth
                                name="Address"
                                label={t('address')}
                                type="Address"
                                id="Address"
                                autoComplete="new-password"
                                onChange={(e) => setAddress(e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                required
                                fullWidth
                                name="Phone"
                                label={t('phone')}
                                type="Phone"
                                id="Phone"
                                autoComplete="new-password"
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                required
                                fullWidth
                                type="number"
                                name="Age"
                                label={t('age')}
                                id="Age"
                                autoComplete="new-password"
                                onChange={(e) => setAge(e.target.value)}
                            />
                        </Grid>
                    </Grid>
                    <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
                        {t('signUpButton')}
                    </Button>
                    <Grid container justifyContent="flex-end">
                        <Grid item>
                            <Link href="/login" variant="body2">
                                {t('alreadyHaveAccount')}
                            </Link>
                        </Grid>
                    </Grid>
                </Box>
            </Box>
        </Container>
    );
};

export default Register;