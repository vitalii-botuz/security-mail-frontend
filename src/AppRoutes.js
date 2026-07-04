import { observer } from "mobx-react-lite";
import { Route, Routes } from "react-router-dom";
import { LOGIN, TRANSACTIONS, SUBSCRIPTIONS, REGISTER, USER_PAGE, CHATS, MY_CHATS, PARTICIPANTS, MESSAGES,
    MY_SUBSCRIPTIONS, MY_TRANSACTIONS } from "./Utils/consts";
import UsersPage from "./Pages/Admin/UsersPage";
import ChatsPage from "./Pages/Admin/ChatsPage";
import MyChatPage from "./Pages/Profile/MyChats";
import MessagesPage from "./Pages/Admin/MessagesPage";
import ParticipantsPage from "./Pages/Admin/ParticipantsPage";
import TransactionsPage from "./Pages/Admin/TransactionsPage";
import SubscriptionsPage from "./Pages/Admin/SubscriptionsPage";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import MyTransactions from "./Pages/Profile/MyTransactions";
import MySubscriptions from "./Pages/Profile/MySubscriptions";

const AppRoutes = observer(() => {
    return (
        <Routes>
            <Route path={USER_PAGE} exact element={<UsersPage />} />
            <Route path={LOGIN} exact element={<Login />} />
            <Route path={REGISTER} exact element={<Register />} />
            <Route path={TRANSACTIONS} exact element={<TransactionsPage />} />
            <Route path={SUBSCRIPTIONS} exact element={<SubscriptionsPage />} />
            <Route path={MY_TRANSACTIONS} exact element={<MyTransactions />} />
            <Route path={MY_SUBSCRIPTIONS} exact element={<MySubscriptions />} />
            <Route path={CHATS} exact element={<ChatsPage />} />
            <Route path={MY_CHATS} exact element={<MyChatPage />} />
            <Route path={PARTICIPANTS} exact element={<ParticipantsPage />} />
            <Route path={MESSAGES} exact element={<MessagesPage />} />
        </Routes>
    )
})

export default AppRoutes