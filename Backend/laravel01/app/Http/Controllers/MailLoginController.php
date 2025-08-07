<?php
namespace App\Http\Controllers;

use Illuminate\Support\Facades\Cache;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Mail\SendOtpMail;
use App\Models\MailOtp;
use App\Models\User;
use Carbon\Carbon;

class MailLoginController extends Controller
{
    public function sendOtp(Request $request)
    {
        $request->validate(['email' => 'required|email']);

        $otp = rand(100000, 999999);

        MailOtp::updateOrCreate(
            ['email' => $request->email],
            [
                'otp' => $otp,
                'is_verified' => false,
                'created_at' => now()
            ]
        );

        Mail::to($request->email)->send(new SendOtpMail($otp));

        return response()->json(['message' => 'OTP sent to email']);
    }

    public function verifyOtp(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'otp' => 'required'
        ]);

        $otpData = MailOtp::where('email', $request->email)
                          ->where('otp', $request->otp)
                          ->first();

        if (!$otpData) {
            return response()->json(['message' => 'Invalid OTP'], 401);
        }

        if (Carbon::parse($otpData->created_at)->addMinutes(5)->isPast()) {
            return response()->json(['message' => 'OTP expired'], 401);
        }

        $otpData->update(['is_verified' => true]);

        $user = User::firstOrCreate(
            ['email' => $request->email],
            ['name' => explode('@', $request->email)[0]]
        );

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'OTP verified',
            'token' => $token,
            'user' => $user
        ]);
    }
}
