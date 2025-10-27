<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Password;
class UpdateUserProfileRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => 'nullable|string|max:255',
            'gender' => 'nullable|string|max:25',
            'username' => [
                'nullable',
                'string',
                'max:55',
                'unique:users,username,' . $this->user()->id,
                'unique:companies,username,' . $this->user()->id
            ],
            'password' => [
                'nullable',
                'string',
                Password::min(8),
            ],
            'address' => 'nullable|string|max:255',
            'email' => [
                'nullable',
                'email',
                'unique:users,email,' . $this->user()->id,
                'unique:companies,email,' . $this->user()->id
            ],
        ];
    }
}
