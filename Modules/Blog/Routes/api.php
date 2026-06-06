<?php

use Illuminate\Support\Facades\Route;
use Blog\Controllers\BlogController;

Route::prefix('api/blog')->group(function () {
    Route::get('/', [BlogController::class, 'index']);
    Route::post('/', [BlogController::class, 'create']);
    Route::put('/{blog}', [BlogController::class, 'update']);
    Route::delete('/{blog}', [BlogController::class, 'delete']);
});
