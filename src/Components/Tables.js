import React from 'react';
import { useLocation } from 'react-router-dom';
import { CHATS, PARTICIPANTS, MESSAGES, USER_PAGE, TRANSACTIONS, SUBSCRIPTIONS } from '../Utils/consts';
import UpdateUserForm from './Users/UpdateUserForm';
import UpdateSubscriptionForm from './Subscriptions/UpdateSubscriptionForm';
import UpdateTransactionForm from "./Transactions/UpdateTransactionForm";
import UpdateChatForm from "./Chats/UpdateChatForm";
import UpdateMessageForm from "./Messages/UpdateMessageForm";
import { useTranslation } from 'react-i18next';
import './tables-wrap.css'

const Tables = ({ headers, data, onRemove }) => {
    const { t } = useTranslation();
    const location = useLocation();
    const deleteEntity = (id) => {
        onRemove(id)
    }

    return (
        <table className="table table-dark table-striped">
            <thead>
            <tr>
                {headers.map((header, index) => (
                    <th key={index}>{header}</th>
                ))}
            </tr>
            </thead>
            <tbody>
            {data.map((row, rowIndex) => (
                <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                        <td key={cellIndex} className="wrap-text">{cell}</td>
                    ))}
                    <td>
                        <div className="d-flex">
                            {
                                location.pathname === USER_PAGE ? <UpdateUserForm user={row} /> :
                                    location.pathname === SUBSCRIPTIONS ? <UpdateSubscriptionForm subscription={row} /> :
                                        location.pathname === TRANSACTIONS ? <UpdateTransactionForm transaction={row} /> :
                                            location.pathname === CHATS ? <UpdateChatForm chat={row} /> :
                                                location.pathname === MESSAGES ? <UpdateMessageForm message={row} /> :
                                                    ''
                            }
                            <button
                                className="btn btn-danger btn-sm mr-2"
                                onClick={() => deleteEntity(row[0])}
                            >
                                {t('delete')}
                            </button>
                        </div>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    );
};

export default Tables;