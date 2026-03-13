<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    /** Get list of all users */
    public function index(): Response
    {
        $users = User::where('id', '!=', auth()->user()->id)->get();
        $unreadMessages = auth()->user()
            ->receivedMessages()
            ->with('sender:id,name')
            ->whereNull('read_at')
            ->count();

        return Inertia::render('users/index', compact('users', 'unreadMessages'));
    }
}
