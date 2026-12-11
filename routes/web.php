<?php

use App\Http\Controllers\EjerciciosController;
use App\Http\Controllers\PlanesController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\RutinasController;
use Illuminate\Support\Facades\Route;

Route::get('/dashboard', [ProfileController::class, 'dashboard'])->name('dashboard');
Route::get('/', [PlanesController::class, 'index'])->name('index');
Route::resource('/plan', PlanesController::class);
Route::resource('/rutinas', RutinasController::class);
Route::resource('/ejercicios', EjerciciosController::class);

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
