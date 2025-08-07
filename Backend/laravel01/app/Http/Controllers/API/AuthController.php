<?php

namespace App\Http\Controllers\API;

use Illuminate\Support\Facades\Cache;
use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Otp;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log; 
use App\Mail\SendOTP;
use Illuminate\Support\Str;
use Carbon\Carbon;
use Laravel\Socialite\Facades\Socialite;
use Illuminate\Support\Facades\Auth;
use Exception;
use Google\Client as GoogleClient;
use Twilio\Rest\Client;



class AuthController extends Controller
{
    public function register(Request $request)
    {
        $fields = $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:users,email',
            'phone' => 'required|string|unique:users,phone',
            'password' => 'required|string|confirmed',
            'password_confirmation' => 'required|string',
        ]);

        $user = User::create([
            'name' => $fields['name'],
            'email' => $fields['email'],
            'phone' => $fields['phone'],
            'password' => Hash::make($fields['password']),
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json(['user' => $user, 'token' => $token], 201);
    }

    public function login(Request $request)
    {
        $fields = $request->validate([
            'email' => 'required_without_all:phone,credential|email',
            'phone' => 'required_without_all:email,credential|string',
            'password' => 'required_without_all:otp,credential|string',
            'otp' => 'required_without_all:password,credential|string',
            'credential' => 'required_without_all:email,phone|string',
        ]);

        // Google Auth Flow
        if (isset($fields['credential'])) {
            return $this->handleGoogleAuth($fields['credential']);
        }

        // OTP Login Flow
        if (isset($fields['phone']) && isset($fields['otp'])) {
            return $this->handleOtpLogin($fields['phone'], $fields['otp']);
        }

        // Email/Password Login Flow
        if (isset($fields['email']) && isset($fields['password'])) {
            return $this->handleEmailPasswordLogin($fields['email'], $fields['password']);
        }

        return response()->json(['message' => 'Invalid login method'], 400);
    }
    public function handleGoogleAuth(Request $request)
    {
        $request->validate([
            'credential' => 'required|string',
        ]);

        try {
            $client = new GoogleClient(['client_id' => env('GOOGLE_CLIENT_ID')]);
            $payload = $client->verifyIdToken($request->credential);
            
            if (!$payload) {
                return response()->json(['message' => 'Invalid Google token'], 401);
            }
            
            // Extract user data from payload
            $googleId = $payload['sub'];
            $email = $payload['email'];
            $name = $payload['name'] ?? explode('@', $email)[0];
            $avatar = $payload['picture'] ?? null;

            // Find or create user
            $user = User::firstOrCreate(
                ['email' => $email],
                [
                    'name' => $name,
                    'password' => Hash::make(Str::random(24)),
                    'google_id' => $googleId,
                    'avatar' => $avatar,
                    'email_verified_at' => Carbon::now(),
                ]
            );

            // Update user if Google ID was missing
            if (empty($user->google_id)) {
                $user->update(['google_id' => $googleId]);
            }

            // Create access token
            $token = $user->createToken('google_token')->plainTextToken;

            return response()->json([
                'user' => $user,
                'token' => $token,
                'token_type' => 'bearer',
            ]);

        } catch (Exception $e) {
            Log::error('Google Auth Error: ' . $e->getMessage());
            return response()->json([
                'message' => 'Google authentication failed',
                'error' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }
    protected function handleOtpLogin($phone, $otp)
    {
        // Verify OTP
        $otpRecord = Otp::where('phone', $phone)
                        ->where('otp', $otp)
                        ->where('expires_at', '>', Carbon::now())
                        ->first();

        if (!$otpRecord) {
            return response()->json(['message' => 'Invalid OTP or OTP expired'], 401);
        }

        // Mark OTP as verified
        $otpRecord->update(['verified' => true]);

        // Find or create user
        $user = User::firstOrCreate(
            ['phone' => $phone],
            [
                'name' => 'User-' . Str::random(8),
                'email' => Str::random(8) . '@temp.example.com',
                'password' => Hash::make(Str::random(16))
            ]
        );

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json(['user' => $user, 'token' => $token]);
    }

    protected function handleEmailPasswordLogin($email, $password)
    {
        $user = User::where('email', $email)->first();

        if (!$user || !Hash::check($password, $user->password)) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json(['user' => $user, 'token' => $token]);
    }

    // Change from protected to public
public function sendPhoneOTP(Request $request)
    {
        $request->validate([
            'phone' => 'required|string|max:15|regex:/^\+?[0-9]{10,15}$/'
        ]);

        try {
            return $this->processPhoneOTP($request->phone);
        } catch (\Exception $e) {
            Log::error("OTP sending failed: " . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to send OTP'
            ], 500);
        }
    }

 protected function processPhoneOTP(string $phone)
    {
        // Rate limiting (1 OTP per minute)
        if (Otp::where('phone', $phone)
            ->where('created_at', '>', now()->subMinutes(1))
            ->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'Please wait before requesting another OTP'
            ], 429);
        }

        $otp = $this->generateOTP();
        $this->storeOTP($phone, $otp);
        $this->sendOTPToPhone($phone, $otp);

        return response()->json([
            'success' => true,
            'message' => config('app.env') === 'local' 
                ? 'OTP: '.$otp.' (Development only)' 
                : 'OTP sent successfully',
            'otp' => config('app.env') === 'local' ? $otp : null
        ]);
    }
   protected function generateOTP(): string
    {
        return str_pad(rand(0, 999999), 6, '0', STR_PAD_LEFT);
    }

    /**
     * Store OTP in database
     */
    protected function storeOTP(string $phone, string $otp): void
    {
        Otp::updateOrCreate(
            ['phone' => $phone],
            [
                'otp' => $otp,
                'expires_at' => now()->addMinutes(10),
                'verified' => false
            ]
        );
    }

    /**
     * Send OTP via SMS (Twilio implementation)
     */
    protected function sendOTPToPhone(string $phone, string $otp): void
    {
        if (config('app.env') !== 'production') {
            return; // Skip in non-production environments
        }

        try {
            $twilio = new Client(
                config('services.twilio.sid'),
                config('services.twilio.token')
            );

            $twilio->messages->create(
                $phone,
                [
                    'from' => config('services.twilio.phone'),
                    'body' => "Your OTP code is: $otp. Valid for 10 minutes."
                ]
            );
        } catch (\Exception $e) {
            Log::error("SMS sending failed to $phone: " . $e->getMessage());
            throw $e;
        }
    }

public function sendEmailOtp(Request $request)
{
    $request->validate([
        'email' => 'required|email'
    ]);

    $otp = rand(100000, 999999);
    Cache::put('email_otp_' . $request->email, $otp, now()->addMinutes(10));

    // Send email
    Mail::raw("Your OTP is: $otp", function ($message) use ($request) {
        $message->to($request->email)
                ->subject('Your OTP Code');
    });

    return response()->json(['message' => 'OTP sent successfully']);
}

public function verifyEmailOtp(Request $request)
{
    $request->validate([
        'email' => 'required|email',
        'otp' => 'required'
    ]);

    $cachedOtp = Cache::get('email_otp_' . $request->email);

    if (!$cachedOtp || $cachedOtp != $request->otp) {
        return response()->json(['message' => 'Invalid or expired OTP'], 401);
    }

    // You can now log the user in or create a session/token
    return response()->json(['message' => 'OTP verified successfully']);
}

    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();
        return response()->json(['message' => 'Logged out']);
    }

    public function me(Request $request)
    {
        return response()->json($request->user());
    }
public function verifyPhoneOTP(Request $request)
{
    $request->validate([
        'phone' => 'required|string|regex:/^\+?[0-9]{10,15}$/',
        'otp'   => 'required|string|size:6',
    ]);
    $otpRecord = \DB::table('otps')
        ->where('phone', $request->phone)
        ->where('otp', $request->otp)
        ->where('expires_at', '>', now())
        ->where('verified', false)
        ->first();

    if (!$otpRecord) {
        return response()->json(['success' => false, 'message' => 'Invalid or expired OTP'], 401);
    }

    \DB::table('otps')->where('id', $otpRecord->id)->update(['verified' => true]);

    // Find or create user as needed
    $user = \App\Models\User::firstOrCreate(
        ['phone' => $request->phone],
        [
            'name' => 'User-' . \Illuminate\Support\Str::random(8),
            'email' => \Illuminate\Support\Str::random(8) . '@temp.example.com',
            'password' => \Illuminate\Support\Facades\Hash::make(\Illuminate\Support\Str::random(16))
        ]
    );
    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'success' => true,
        'user'    => $user,
        'token'   => $token
    ]);
}
};