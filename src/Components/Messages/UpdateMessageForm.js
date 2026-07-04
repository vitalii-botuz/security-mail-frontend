import React, { useState } from 'react';
import { putMessage } from '../../API/MessagesApi';
import {
    Button, TextField, Dialog, DialogActions, DialogContent, DialogTitle
} from '@mui/material';

const UpdateMessageForm = ({ message }) => {
    const [open, setOpen] = useState(false);

    const [id] = useState(message[0]);
    const [content, setContent] = useState(message[3]);

    const handleOk = () => {
        putMessage({
            encrypted_content: content
        }, id);
        setOpen(false);
    };

    return (
        <div>
            <button className="btn btn-primary btn-sm" onClick={() => setOpen(true)}>
                Edit
            </button>

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Edit Message</DialogTitle>
                <DialogContent>

                    <TextField
                        label="Encrypted Content"
                        fullWidth
                        variant="standard"
                        value={content}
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

export default UpdateMessageForm;