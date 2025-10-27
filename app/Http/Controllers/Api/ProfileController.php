<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\UpdateCompanyProfileRequest;
use App\Http\Requests\UpdateUserProfileRequest;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function updateCompany(UpdateCompanyProfileRequest $request) {
        
        $company = $request->user();
        if (!$company) {
            return response()->json(['error' => 'Unauthenticated'], 401);
        }
        $data = $request->validated();
        $updated = false;

        $fields = [
            'name',
            'address',
            'username',
            'email',
        ];

        foreach ($fields as $field) {
            if (isset($data[$field]) && $company->$field !== $data[$field]) {
                $company->$field = $data[$field];
                $updated = true;
            }
        }

        if ($updated) {
            $company->save();
            return response()->json([
                'message' => 'Profile updated successfully',
                'user' => $company,
            ], 200);
        } else{
            return response()->json([
                'message' => 'No changes made',
            ], 200);
        }
    }

    public function userProfile(Request $request) {
    $user = $request->user(); // auth()->user() juga bisa

    return response()->json([
        'money' => $user->money ?? 0,
        'waste' => $user->waste ?? 0,
    ], 200);
    }

    public function companyProfile(Request $request) {
        $company = $request->user();

        return response()->json([
            'waste' => $company->waste ?? 0,
        ], 200);
    }

    public function updateUser(UpdateUserProfileRequest $request) {
        
        $user = $request->user();
        if (!$user) {
            return response()->json(['error' => 'Unauthenticated'], 401);
        }
        $data = $request->validated();
        $updated = false;

        $fields = [
            'name',
            'gender',
            'username',
            'address',
            'email',
        ];

        foreach ($fields as $field) {
            if (isset($data[$field]) && $user->$field !== $data[$field]) {
                $user->$field = $data[$field];
                $updated = true;
            }
        }

        if ($updated) {
            $user->save();
            return response()->json([
                'message' => 'Profile updated successfully',
                'user' => $user,
            ], 200);
        } else{
            return response()->json([
                'message' => 'No changes made',
            ], 200);
        }
    }
}
