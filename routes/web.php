<?php

use App\Http\Controllers\MessageController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    // Users routes
    Route::get('/users', [UserController::class, 'index'])->name('users.index');

    // Messages routes
    Route::get('/messages', [MessageController::class, 'index'])->name('messages.index');
    Route::get('/send-message/{user}', [MessageController::class, 'sendView'])->name('messages.sendView');
    Route::post('/send-message/{user}', [MessageController::class, 'send'])->name('messages.send');
    Route::post('/read-message/{message}', [MessageController::class, 'setMessageRead'])->name('messages.read');
});

require __DIR__.'/settings.php';
