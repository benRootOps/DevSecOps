<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});
Route::get('/metrics', function () {
    return response("univora_up 1\n", 200)
           ->header('Content-Type', 'text/plain');
});

Route::get('/health', function () {
    return response("ok", 200)
           ->header('Content-Type', 'text/plain');
});