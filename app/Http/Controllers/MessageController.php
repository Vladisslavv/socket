<?php

namespace App\Http\Controllers;

use App\Events\NewMessage;
use App\Http\Requests\SendMessageRequest;
use App\Models\Message;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class MessageController extends Controller
{
    /**
     * Get list of messages that belongs to user
     */
    public function index(): Response
    {
        $messages = auth()->user()
            ->receivedMessages()
            ->with('sender:id,name')
            ->orderBy('created_at', 'desc')
            ->get();

        // Update all unread messages
        Message::where('receiver_id', auth()->user()->id)
            ->whereNull('read_at')
            ->update([
                'read_at' => now(),
            ]);

        return Inertia::render('messages/index', [
            'messages' => $messages,
            'userId' => auth()->user()->id,
        ]);
    }

    /**
     * Send message view
     */
    public function sendView(User $user): Response
    {
        return Inertia::render('messages/send', compact('user'));
    }

    /**
     * Send message to user
     */
    public function send(SendMessageRequest $request, User $user): RedirectResponse
    {
        $data = $request->validated();

        $message = Message::create([
            'sender_id' => auth()->id(),
            'receiver_id' => $user->id,
            'message' => $data['message'],
        ]);

        $message['sender'] = [
            'id' => $message->sender_id,
            'name' => User::find($message->sender_id)->name,
        ];

        NewMessage::dispatch($message);

        return redirect()->route('users.index')->with('success', 'Message sent!');
    }

    /**
     * Set message read
     */
    public function setMessageRead(Message $message): void
    {
        $message->read_at = now();
        $message->save();
    }
}
