import React, { useState } from 'react';
import { postMessage } from '../../API/MessagesApi';
import {
    Button, TextField, Dialog, DialogActions, DialogContent, DialogTitle
} from '@mui/material';

const CreateMessageForm = () => {
    const [open, setOpen] = useState(false);
    const [chatId, setChatId] = useState('');
    const [content, setContent] = useState('');
    const userId = localStorage.getItem('id');

    const handleOk = () => {
        postMessage({
            chat_id: chatId,
            sender_id: parseInt(userId),
            encrypted_content: content,
            content_type: 'text'
        });
        setOpen(false);
    };

    return (
        <div>
            <button className="btn btn-success" onClick={() => setOpen(true)}>
                Send Message
            </button>

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Send Message</DialogTitle>
                <DialogContent>

                    <TextField
                        label="Chat ID"
                        fullWidth
                        variant="standard"
                        onChange={(e) => setChatId(e.target.value)}
                    />

                    <TextField
                        label="Encrypted Content"
                        fullWidth
                        variant="standard"
                        onChange={(e) => setContent(e.target.value)}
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

export default CreateMessageForm;