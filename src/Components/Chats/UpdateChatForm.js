import React, { useState } from 'react';
import { putChat } from '../../API/ChatsApi';
import {
    Button, TextField, Dialog, DialogActions, DialogContent, DialogTitle
} from '@mui/material';

const UpdateChatForm = ({ chat }) => {
    const [open, setOpen] = useState(false);

    const [id] = useState(chat[0]);
    const [isGroup, setIsGroup] = useState(chat[1]);
    const [title, setTitle] = useState(chat[2]);

    const formData = {
        is_group: isGroup,
        title: title
    };

    const handleOk = () => {
        putChat(formData, id);
        setOpen(false);
    };

    return (
        <div>
            <button className="btn btn-primary btn-sm" onClick={() => setOpen(true)}>
                Edit
            </button>

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Edit Chat</DialogTitle>
                <DialogContent>

                    <TextField
                        label="Is Group"
                        fullWidth
                        variant="standard"
                        value={isGroup}
                        onChange={(e) => setIsGroup(e.target.value === 'true')}
                    />

                    <TextField
                        label="Title"
                        fullWidth
                        variant="standard"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleOk}>OK</Button>
                </DialogActions>
            </Dialog>
        </div>
    );
};

export default UpdateChatForm;