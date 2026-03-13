import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { sendView, index as messages} from '@/routes/messages';

export default function Index(props) {
    const { users, unreadMessages } = props;

    return (
        <AppLayout>
            <div className="py-10 px-10">
                <div>
                    <div>
                        {
                            !unreadMessages ? (
                                <Card className="mb-4">
                                    <CardContent>You have no unread messages.</CardContent>
                                </Card>
                                ) : (
                                <Card className="mb-4">
                                    <CardContent>You have {unreadMessages} unread messages go to <a href={messages().url}>Messages</a> to read them.</CardContent>
                                </Card>
                            )
                        }
                    </div>
                </div>
                {
                    !users.length ? (
                        <Card>
                            <CardContent>There are no users.</CardContent>
                        </Card>
                    ) : users.map(user => (
                        <Card key={user.id} className="px-4 mb-4">
                            <CardTitle>{user.name}</CardTitle>
                            <CardFooter>
                                <Button asChild>
                                    <a href={sendView({ user: user.id }).url}>Send message</a>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))
                }
            </div>
        </AppLayout>
    );
}
