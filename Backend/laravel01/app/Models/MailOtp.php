<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MailOtp extends Model
{
    protected $table = 'mail_otps'; // or 'otps' if that’s your table

    protected $fillable = [
        'email',
        'otp',
        'is_verified',
    ];
}
