import React, { useEffect, useState } from 'react';
import Tables from '../../Components/Tables';
import { getTransactions, deleteTransaction } from '../../API/TransactionsApi';
import Search from '../../Components/Search';
import Sort from '../../Components/Sort';
import Filter from '../../Components/Filter';
import { useTranslation } from 'react-i18next';

const MyTransactions = () => {
    const { t } = useTranslation();
    const headers = [
        t('id'),
        t('userId'),
        t('orderId'),
        t('amount'),
        t('currency'),
        t('status'),
        t('description'),
        t('card')
    ];

    const sortOptions = [
        { value: 'amount', label: t('amount') },
        { value: 'status', label: t('status') },
        { value: 'reset', label: t('reset') },
    ];

    const filterOptions = [
        { value: 'success', label: t('success') },
        { value: 'failure', label: t('failure') },
        { value: 'reset', label: t('reset') },
    ];

    const [transactions, setTransactions] = useState([]);
    const [searchValue, setSearchValue] = useState('');
    const [sortOption, setSortOption] = useState('');
    const [filterOption, setFilterOption] = useState('');

    useEffect(() => {
        getTransactions()
            .then((response) => {
                const filteredTransactions = response.filter(
                    (transaction) => transaction.user_id.toString() === localStorage.getItem('id')
                );
                const data = filteredTransactions.map((transaction) => [
                    transaction.id,
                    transaction.user_id,
                    transaction.order_id,
                    transaction.amount,
                    transaction.currency,
                    transaction.status,
                    transaction.description,
                    transaction.card
                ]);
                setTransactions(data);
            })
            .catch((error) => {
                console.error(error);
            });
    }, []);

    const handleSearchChange = (event) => {
        setSearchValue(event.target.value);
    };

    const handleSortChange = (selectedOption) => {
        setSortOption(selectedOption);
    };

    const handleFilterChange = (selectedOption) => {
        setFilterOption(selectedOption);
    };

    const filteredTransactions = transactions.filter((transaction) =>
        transaction.join(' ').toLowerCase().includes(searchValue.toLowerCase())
    );

    const sortedTransactions = [...filteredTransactions].sort((a, b) => {
        if (sortOption === 'amount') {
            return parseFloat(a[3]) - parseFloat(b[3]);
        } else if (sortOption === 'status') {
            return a[5].localeCompare(b[5]);
        }
        return transactions;
    });

    const filteredTransactionsByStatus = sortedTransactions.filter((transaction) => {
        if (filterOption === 'success') {
            return transaction[5] === 'success';
        } else if (filterOption === 'failure') {
            return transaction[5] === 'failure';
        }
        return transactions;
    });

    const deleteTransactionRecord = (id) => {
        deleteTransaction(id)
            .then(() => {
                setTransactions((prevTransactions) => prevTransactions.filter((transaction) => transaction[0] !== id));
            })
            .catch((error) => {
                console.error('Error deleting transaction:', error);
            });
    };

    return (
        <>
            <div className="d-flex navbar-light bg-light">
                <div>
                    <Search value={searchValue} onChange={handleSearchChange} />
                </div>
                <div>
                    <Sort
                        sortOptions={sortOptions}
                        selectedSortOption={sortOption}
                        onSort={handleSortChange}
                    />
                </div>
                <div>
                    <Filter
                        filterOptions={filterOptions}
                        selectedSortOption={filterOption}
                        onFilter={handleFilterChange}
                    />
                </div>
            </div>
            {
                transactions.length === 0
                    ?
                    <div>
                        {t('noRecords')}
                    </div>
                    :
                    <Tables headers={headers} data={filteredTransactionsByStatus} onRemove={deleteTransactionRecord} />
            }
        </>
    );
};

export default MyTransactions;