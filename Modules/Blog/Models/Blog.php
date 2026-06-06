<?php

namespace Blog\Models;

use Blog\Database\Factories\BlogFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Blog extends Model
{
    use SoftDeletes,HasFactory;

    protected $guarded = [];

    public const STATUS_WAIT = 'wait';
    public const STATUS_CONFIRM = 'confirm';
    public const STATUS_REJECT = 'reject';
    public static array $statuses = [
        self::STATUS_WAIT,
        self::STATUS_CONFIRM,
        self::STATUS_REJECT
    ];

    protected static function newFactory() {
        return BlogFactory::new();
    }
}
