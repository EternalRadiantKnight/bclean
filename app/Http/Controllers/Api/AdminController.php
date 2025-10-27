<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\AdminUpdateRequest;
use App\Http\Requests\CreateProductRequest;
use App\Models\Company;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function AdminUpdate(AdminUpdateRequest $request){

        $user = $request->user();
        if (!$user || $user->user_type !== 'admin') {
            return response(['message' => 'unauthorized'], 401);
        }

        $data = $request->validated();

        if ($data['user_type'] === 'company') {
            $model = Company::find($data['id']);
        } else {
            $model = User::find($data['id']);
        }

        if (!$model) {
            return response(['message' => 'Not found'], 404);
        }

        if (array_key_exists('waste', $data) && !is_null($data['waste'])) {
            $model->waste += $data['waste'];
        }
        if (array_key_exists('money', $data) && !is_null($data['money'])) {
            $model->money += $data['money'];
        }

        $model->save();

        return response(['message' => 'Updated successfully', 'data' => $model], 200);
    }

    public function GetAllUsers(Request $request) {
        $user = $request->user();

        if (!$user || $user->user_type !== 'admin') {
            return response(['message' => 'unauthorized'], 401);
        }

        $users = User::all();
        $companies = Company::all();

        $all = $users->concat($companies)->values();

        $all = $all->map(function ($item, $index) {
            $item->original_id = $item->id;
            $item->id = $index + 1;
            return $item;
        });

        return response([
            'users' => $all
        ], 200);
    }

    
}
