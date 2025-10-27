<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\SignupRequest;
use App\Models\Admin;
use App\Models\Company;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(LoginRequest $request) {
        //validation
        $data = $request->validated();

        //checking
        $user = User::where('username', $data['username'])->first();
        $company = Company::where('username', $data['username'])->first();
        $admin = Admin::where('username', $data['username'])->first();

        if ($user && Hash::check($data['password'], $user->password)) {
            //if valid, create token
            $token = $user->createToken('auth_token')->plainTextToken;
            return response([
                'user' => $user,
                'token' => $token,
                'message' => "Login successful"
            ], 200);
        }
        else if ($company && Hash::check($data['password'], $company->password)) {
            //if valid, create token
            $token = $company->createToken('auth_token')->plainTextToken;
            return response([
                'user' => $company,
                'token' => $token,
                'message' => "Login successful"
            ], 200);
        }
        else if ($admin && Hash::check($data['password'], $admin->password)) {
            //if valid, create token
            $token = $admin->createToken('auth_token')->plainTextToken;
            return response([
                'user' => $admin,
                'token' => $token,
                'message' => "Login successful"
            ], 200);
        }

        //wrong usn/pw
        return response(['message' => 'Invalid credentials'], 401);
    }

    public function signup(SignupRequest $request) {

        $data = $request->validated();

        if($data['userType'] === 'user'){
            /** @var User $user */
            $user = User::create([
                'username' => $data['username'],
                'email' => $data['email'],
                'password' => bcrypt($data['password']),
            ]);

            return response(['user' => $user, 'message' => "User profile successfully created"], 201);
        } else if ($data['userType'] === 'company') {
            /** @var Company $company */
            $company = Company::create([
                'username' => $data['username'],
                'email' => $data['email'],
                'password' => bcrypt($data['password']),
            ]);

            return response(['user' => $company, 'message' => "Company profile successfully created!"], 201);
        }
    }

    public function logout(Request $request) {
        // Menghapus token saat ini (token yang digunakan untuk autentikasi)
    $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logged out successfully'
        ], 200);
    }
}
