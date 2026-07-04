import { useNavigate } from 'react-router-dom';
import { LOGIN } from '../Utils/consts';
import { useTranslation } from 'react-i18next';

const NavbarMenu = () => {
    const { i18n } = useTranslation();
    const navigation = useNavigate();

    const logout = () => {
        localStorage.clear();
        navigation(LOGIN);
    };

    return (
        <div>
            {localStorage.getItem('auth') === 'true' ? (
                <>
                    <nav class="navbar navbar-expand-lg navbar-light bg-light">
                        <a class="navbar-brand" href="NavbarMenu.js#">
                            Security Mail
                        </a>
                        <button
                            class="navbar-toggler"
                            type="button"
                            data-toggle="collapse"
                            data-target="#navbarNavDropdown"
                            aria-controls="navbarNavDropdown"
                            aria-expanded="false"
                            aria-label="Toggle navigation"
                        >
                            <span class="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse justify-content-between" id="navbarNavDropdown">
                            <ul class="navbar-nav">
                                <li className="nav-item active">
                                    <a className="nav-link" style={{cursor: 'pointer'}} href="/users">
                                        {i18n.t('users')}
                                    </a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" style={{cursor: 'pointer'}} href="/chats">
                                        {i18n.t('chats')}
                                    </a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" style={{cursor: 'pointer'}} href="/messages">
                                        {i18n.t('messages')}
                                    </a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" style={{cursor: 'pointer'}} href="/participants">
                                        {i18n.t('participants')}
                                    </a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" style={{cursor: 'pointer'}} href="/transactions">
                                        {i18n.t('transactions')}
                                    </a>
                                </li>
                                <li className="nav-item dropdown">
                                    <a
                                        className="nav-link dropdown-toggle"
                                        href="NavbarMenu.js#"
                                        id="navbarDropdownMenuLink"
                                        data-toggle="dropdown"
                                        aria-haspopup="true"
                                        aria-expanded="false"
                                    >
                                        {i18n.t('profile')}
                                    </a>
                                    <div className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                                        <a className="dropdown-item" href="/my-chats">
                                            {i18n.t('myChats')}
                                        </a>
                                        <a className="dropdown-item" href="/my-subscriptions">
                                            {i18n.t('mySubscriptions')}
                                        </a>
                                        <a className="dropdown-item" href="/my-transactions">
                                            {i18n.t('myTransactions')}
                                        </a>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="ms-auto">
                        <ul class="navbar-nav">
                                <li class="nav-item">
                                    <a class="nav-link" onClick={() => i18n.changeLanguage('eu')} style={{ cursor: 'pointer' }}>
                                        EU
                                    </a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link" onClick={() => i18n.changeLanguage('ua')} style={{ cursor: 'pointer' }}>
                                        UA
                                    </a>
                                </li>
                                <li class="nav-item">
                                    <a class="nav-link" onClick={logout} style={{ cursor: 'pointer' }} href="/login">
                                        {i18n.t('logout')}
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </nav>
                </>
            ) : (
                <nav class="navbar navbar-expand-lg navbar-light bg-light">
                    <a class="navbar-brand" href="NavbarMenu.js#">
                        Fake Detection
                    </a>
                    <button
                        class="navbar-toggler"
                        type="button"
                        data-toggle="collapse"
                        data-target="#navbarNavDropdown"
                        aria-controls="navbarNavDropdown"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <ul class="navbar-nav">
                            <li class="nav-item">
                                <a class="nav-link" style={{ cursor: 'pointer' }} href="/login">
                                    {i18n.t('signIn')}
                                </a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" style={{ cursor: 'pointer' }} href="/register">
                                    {i18n.t('signUp')}
                                </a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" onClick={() => i18n.changeLanguage('eu')} style={{ cursor: 'pointer' }}>
                                    EU
                                </a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" onClick={() => i18n.changeLanguage('ua')} style={{ cursor: 'pointer' }}>
                                    UA
                                </a>
                            </li>
                        </ul>
                    </div>
                </nav>
            )}
        </div>
    );
};

export default NavbarMenu;