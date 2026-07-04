import React, { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { postChat } from '../../API/ChatsApi';

const CreateChatForm = () => {
    const [open, setOpen] = useState(false);
    const [isGroup, setIsGroup] = useState(false);
    const [title, setTitle] = useState('');
    const [createdBy, setCreatedBy] = useState('');

    const formData = {
        is_group: isGroup,
        title: title,
        created_by: createdBy
    };

    const handleOk = () => {
        postChat(formData);
        setOpen(false);
    };

    return (
        <div>
            <button className="btn btn-success" onClick={() => setOpen(true)}>
                Add Chat
            </button>

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Create Chat</DialogTitle>
                <DialogContent>

                    <TextField
                        label="Is Group (true/false)"
                        fullWidth
                        variant="standard"
                        onChange={(e) => setIsGroup(e.target.value === 'true')}
                    />

                    <TextField
                        label="Title"
                        fullWidth
                        variant="standard"
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <TextField
                        label="Created By (user id)"
                        fullWidth
                        variant="standard"
                        onChange={(e) => setCreatedBy(e.target.value)}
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

export default CreateChatForm;