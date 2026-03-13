import { router } from '@inertiajs/react';
import Echo from 'laravel-echo';
import Pusher from 'pusher-js';
import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import {read} from '@/routes/messages';

export default function index(props) {
    const { messages, userId } = props;

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [userMessages, setUserMessages] = useState(messages);

    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        window.Pusher = Pusher;

        window.Echo = new Echo({
            broadcaster: 'reverb',
            key: import.meta.env.VITE_REVERB_APP_KEY,
            wsHost: import.meta.env.VITE_REVERB_HOST,
            wsPort: import.meta.env.VITE_REVERB_PORT,
            wssPort: import.meta.env.VITE_REVERB_PORT,
            forceTLS: (import.meta.env.VITE_REVERB_SCHEME ?? 'https') === 'https',
            enabledTransports: ['ws', 'wss'],
        });

        window.Echo.channel('user.' + userId).listen('NewMessage', (e) => {
            setUserMessages(prevMessages => [e.message, ...prevMessages]);
            router.post(read({message: e.message.id}));
        });
    }, []);

    return (
        <AppLayout>
            <div className="py-10 px-10">
                {
                    !userMessages.length ? (
                        <Card>
                            <CardContent>There are no messages.</CardContent>
                        </Card>
                    ) : userMessages.map(message => (
                        <Card key={message.id} className="mb-4">
                            <CardContent>
                                <p>{message.message}</p>
                                <p>Sent by: {message.sender.name}</p>
                                <p>Sent at: {new Date(message.created_at).toLocaleString('uk-UA')}</p>
                            </CardContent>
                        </Card>
                    ))
                }
            </div>

        </AppLayout>
    );
}
