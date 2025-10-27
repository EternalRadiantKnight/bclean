<?php

use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProfileController;
use App\Http\Controllers\Api\ProductController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\Product;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::post('/login', [AuthController::class, 'login']);
Route::post('/signup', [AuthController::class, 'signup']);
Route::middleware('auth:sanctum')->patch('/update/user', [ProfileController::class, 'updateUser']);
Route::middleware('auth:sanctum')->patch('/update/company', [ProfileController::class, 'updateCompany']);
Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);
Route::middleware('auth:sanctum')->get('/user-profile', [ProfileController::class, 'userProfile']);
Route::middleware('auth:sanctum')->get('/company-profile', [ProfileController::class, 'companyProfile']);
Route::get('/items', [ProductController::class, 'index']);
Route::middleware('auth:sanctum')->patch('/product/buy', [ProductController::class, 'BuyProduct']);
Route::middleware('auth:sanctum')->delete('/product/delete', [ProductController::class, 'DeleteProduct']);
Route::middleware('auth:sanctum')->post('/product/create', [ProductController::class, 'AddProducts']);
Route::middleware('auth:sanctum')->patch('/product/edit', [ProductController::class, 'EditProduct']);
Route::middleware('auth:sanctum')->get('/users/getAll', [AdminController::class, 'GetAllUsers']);
Route::middleware('auth:sanctum')->patch('/admin/update', [AdminController::class, 'AdminUpdate']);
