import React from 'react';
import { useTranslation } from 'react-i18next';

const Sort = ({ onSort, sortOptions, selectedSortOption }) => {
    const { t } = useTranslation();
    const handleSortChange = (event) => {
        const selectedOption = event.target.value;
        onSort(selectedOption);
    };

    return (
        <nav className="navbar navbar-light bg-light">
            <div className="dropdown">
                <button
                    className="btn btn-outline-success my-2 my-sm-0 dropdown-toggle"
                    type="button"
                    id="sortDropdown"
                    data-toggle="dropdown"
                    aria-haspopup="true"
                    aria-expanded="false"
                >
                    {t('sort')}
                </button>
                <div className="dropdown-menu" aria-labelledby="sortDropdown">
                    {sortOptions.map((option, index) => (
                        <button
                            key={index}
                            className={`dropdown-item ${selectedSortOption === option.value ? 'active' : ''}`}
                            type="button"
                            onClick={handleSortChange}
                            value={option.value}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Sort;