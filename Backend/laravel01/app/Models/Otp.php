<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Carbon\Carbon;

class Otp extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'phone',
        'email',
        'otp',
        'expires_at',
        'verified'
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array
     */
    protected $casts = [
        'expires_at' => 'datetime',
        'verified' => 'boolean'
    ];

    /**
     * Scope a query to only include valid OTPs (not expired and not verified)
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeValid($query)
    {
        return $query->where('expires_at', '>', Carbon::now())
                    ->where('verified', false);
    }

    /**
     * Scope a query to find OTP by phone
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  string  $phone
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeByPhone($query, $phone)
    {
        return $query->where('phone', $phone);
    }

    /**
     * Scope a query to find OTP by email
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  string  $email
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeByEmail($query, $email)
    {
        return $query->where('email', $email);
    }

    /**
     * Mark OTP as verified
     *
     * @return bool
     */
    public function markAsVerified()
    {
        return $this->update(['verified' => true]);
    }

    /**
     * Check if OTP is expired
     *
     * @return bool
     */
    public function isExpired()
    {
        return $this->expires_at->isPast();
    }
}