import { Textarea } from '@headlessui/react';
import { useForm } from '@inertiajs/react';
import React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { send as sendRoute } from '@/routes/messages'
import type { SendMessageForm } from '@/types';

export default function send(props) {

    const { user } = props;

    const { data, setData, post, errors, processing } = useForm<Required<SendMessageForm>>({
        message: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>|React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setData(name as keyof SendMessageForm, value);
    };

    const submit = (e) => {
        e.preventDefault();
        post(sendRoute({user: user.id}).url);
    };

    return (
        <AppLayout>
            <form className="py-10 px-10" onSubmit={submit}>
                <div className="flex flex-col gap-3 mb-3">
                    <Label htmlFor="message">
                        Message
                    </Label>
                    <Textarea
                        id="message"
                        className="border-1 border-grey rounded-lg p-4 h-[350px]"
                        name="message"
                        cols={30}
                        rows={50}
                        value={data.message}
                        onChange={handleChange} />
                    {
                        errors.message ? (
                            <div className="text-red-600">{errors.message}</div>
                        ) : ''
                    }
                </div>
                <Button className="w-full cursor-pointer">Send</Button>
            </form>
        </AppLayout>
    )
}
