import React, { useState } from 'react';
import { postParticipant } from '../../API/ParticipantsApi';
import {
    Button, TextField, Dialog, DialogActions, DialogContent, DialogTitle
} from '@mui/material';

const CreateParticipantForm = () => {
    const [open, setOpen] = useState(false);
    const [chatId, setChatId] = useState('');
    const [userId, setUserId] = useState('');

    const handleOk = () => {
        postParticipant({
            chat_id: chatId,
            user_id: userId
        });
        setOpen(false);
    };

    return (
        <div>
            <button className="btn btn-success" onClick={() => setOpen(true)}>
                Add Participant
            </button>

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Add Participant</DialogTitle>
                <DialogContent>

                    <TextField
                        label="Chat ID"
                        fullWidth
                        variant="standard"
                        onChange={(e) => setChatId(e.target.value)}
                    />

                    <TextField
                        label="User ID"
                        fullWidth
                        variant="standard"
                        onChange={(e) => setUserId(e.target.value)}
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

export default CreateParticipantForm;