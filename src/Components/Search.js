import { useTranslation } from 'react-i18next';
const Search = ({ value, onChange }) => {
    const { t } = useTranslation();
    return (
        <nav className="navbar navbar-light bg-light">
            <form className="form-inline">
                <input
                    className="form-control mr-sm-2"
                    type="search"
                    placeholder={t('search')}
                    aria-label="Search"
                    value={value}
                    onChange={onChange}
                />
                <button className="btn btn-outline-success my-2 my-sm-0" type="submit">
                    {t('search')}
                </button>
            </form>
        </nav>
    );
};

export default Search;