import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
    resources: {
        en: {
            translation: {

                // AUTH
                signUp: 'Sign up',
                signIn: 'Sign In',
                logout: 'Logout',
                registration: 'Registration',

                email: 'Email',
                username: 'Username',
                password: 'Password',

                // USER
                users: 'Users',
                profile: 'Profile',
                genderMale: 'Male',
                genderFemale: 'Female',

                firstName: 'First Name',
                lastName: 'Last Name',
                gender: 'Gender',
                address: 'Address',
                phone: 'Phone',
                age: 'Age',

                // UI
                add: 'Add +',
                cancel: 'Cancel',
                ok: 'Ok',
                search: 'Search',
                sort: 'Sort',
                filter: 'Filter',
                delete: 'Delete',
                edit: 'Edit',
                reset: 'Reset',

                // TABLE
                id: 'ID',

                // CHECKS / SUBSCRIPTIONS / TRANSACTIONS
                checks: 'Checks',
                subscriptions: 'Subscriptions',
                transactions: 'Transactions',

                myChecks: 'My Checks',
                mySubscriptions: 'My Subscriptions',
                myTransactions: 'My Transactions',

                active: 'Active',
                expired: 'Expired',
                success: 'Success',
                failed: 'Failed',

                startDate: 'Start Date',
                endDate: 'End Date',

                amount: 'Amount',
                currency: 'Currency',
                card: 'Card',

                // CHAT SYSTEM (NEW)
                chats: 'Chats',
                messages: 'Messages',
                participants: 'Participants',

                myChats: 'My Chats',

                isGroup: 'Is Group',
                title: 'Title',
                createdBy: 'Created By',

                chatId: 'Chat ID',
                senderId: 'Sender ID',
                content: 'Content',
                type: 'Type',
                isRead: 'Read',

                selectChat: 'Select a chat',
                typeMessage: 'Type message...',

                userId: 'User ID',

                // MISC
                records: 'No records',
                signInButton: 'Sign in',
                signUpButton: 'Sign up',
                alreadyHaveAccount: 'Already have account?',
            },
        },

        ua: {
            translation: {

                // AUTH
                signUp: 'Зареєструватися',
                signIn: 'Увійти',
                logout: 'Вийти',
                registration: 'Реєстрація',

                email: 'Електронна пошта',
                username: "Ім'я користувача",
                password: 'Пароль',

                // USER
                users: 'Користувачі',
                profile: 'Профіль',

                genderMale: 'Чоловік',
                genderFemale: 'Жінка',

                firstName: "Ім'я",
                lastName: 'Прізвище',
                gender: 'Стать',
                address: 'Адреса',
                phone: 'Телефон',
                age: 'Вік',

                // UI
                add: 'Додати +',
                cancel: 'Відміна',
                ok: 'Ок',
                search: 'Пошук',
                sort: 'Сортування',
                filter: 'Фільтр',
                delete: 'Видалити',
                edit: 'Змінити',
                reset: 'Скинути',

                // TABLE
                id: 'ID',

                // MODULES
                checks: 'Перевірки',
                subscriptions: 'Підписки',
                transactions: 'Транзакції',

                myChecks: 'Мої перевірки',
                mySubscriptions: 'Мої підписки',
                myTransactions: 'Мої транзакції',

                active: 'Активний',
                expired: 'Завершений',
                success: 'Успішно',
                failed: 'Невдало',

                startDate: 'Дата початку',
                endDate: 'Дата завершення',

                amount: 'Сума',
                currency: 'Валюта',
                card: 'Карта',

                // CHAT SYSTEM
                chats: 'Чати',
                messages: 'Повідомлення',
                participants: 'Учасники',

                myChats: 'Мої чати',

                isGroup: 'Груповий',
                title: 'Назва',
                createdBy: 'Створив',

                chatId: 'ID чату',
                senderId: 'ID відправника',
                content: 'Контент',
                type: 'Тип',
                isRead: 'Прочитано',

                selectChat: 'Оберіть чат',
                typeMessage: 'Введіть повідомлення...',

                userId: 'ID користувача',

                // MISC
                records: 'Немає записів',
                signInButton: 'Увійти',
                signUpButton: 'Зареєструватися',
                alreadyHaveAccount: 'Вже маєте акаунт?',
            },
        },
    },

    lng: 'en',
    fallbackLng: 'en',
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);