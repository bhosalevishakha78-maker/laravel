<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;

class OTPController extends Controller
{
    // Send OTP to phone number
    public function send(Request $request)
    {
        // Validate input phone number
        $validator = Validator::make($request->all(), [
            'phone' => 'required|string|regex:/^\+?[0-9]{10,15}$/'
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()], 400);
        }

        $phone = $request->phone;
        // Generate a 6-digit OTP with leading zeros if needed
        $otp = str_pad(rand(0, 999999), 6, '0', STR_PAD_LEFT);
        $expiresAt = Carbon::now()->addMinutes(5);

        try {
            // Store or update the OTP record in the DB
            DB::table('otps')->updateOrInsert(
                ['phone' => $phone],
                [
                    'otp' => $otp,
                    'expires_at' => $expiresAt,
                    'verified' => false,  // Make sure 'verified' column exists in your table
                    'created_at' => now(),
                    'updated_at' => now()
                ]
            );

            // TODO: Add your SMS gateway integration here to send the OTP to the phone

            Log::info("OTP sent to phone: {$phone}");

            return response()->json([
                'success' => true,
                'message' => 'OTP sent successfully',
                // For local development only - do not expose OTP in production
                'otp' => config('app.env') === 'local' ? $otp : null
            ]);
        } catch (\Exception $e) {
            Log::error('Failed to send OTP: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to send OTP'
            ], 500);
        }
    }

    // Verify OTP for phone number
    public function verify(Request $request)
    {
        // Validate phone and OTP inputs
        $validator = Validator::make($request->all(), [
            'phone' => 'required|string|regex:/^\+?[0-9]{10,15}$/',
            'otp' => 'required|string|size:6',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()], 400);
        }

        $phone = $request->phone;
        $otp = $request->otp;

        // Lookup valid, non-verified OTP for the phone number
        $otpRecord = DB::table('otps')
            ->where('phone', $phone)
            ->where('otp', $otp)
            ->where('expires_at', '>', Carbon::now())
            ->where('verified', false)  // Prevent reuse of OTP
            ->first();

        if (!$otpRecord) {
            return response()->json(['success' => false, 'message' => 'Invalid or expired OTP'], 401);
        }

        // Mark the OTP as verified to prevent reuse
        DB::table('otps')->where('id', $otpRecord->id)->update(['verified' => true]);

        return response()->json(['success' => true, 'message' => 'OTP verified successfully']);
    }
}
