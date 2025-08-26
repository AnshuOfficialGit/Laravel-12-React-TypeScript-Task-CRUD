<?php

use App\Http\Controllers\task\TaskController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

Route::middleware(['auth'])->prefix('tasks')->group(function () {
    Route::get('/', [TaskController::class, 'index'])->name('tasks.index');
    Route::get('/create', [TaskController::class, 'create'])->name('tasks.create');
    Route::post('/save', [TaskController::class, 'store'])->name('tasks.store');
    Route::get('/edit/{id}', [TaskController::class, 'edit'])->name('tasks.edit');
    Route::post('update/{id}', [TaskController::class, 'update'])->name('tasks.update');
    Route::get('/details/{id}', [TaskController::class, 'show'])->name('tasks.show');
    Route::delete('/delete/{id}', [TaskController::class, 'destroy'])->name('tasks.destroy');
});
require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
