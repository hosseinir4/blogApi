<?php

use Illuminate\Http\JsonResponse;

function success_response(?object $data, int $status, string $message = '',$extra = null): JsonResponse
{
    return response()->json(['data' => $data,'extra' => $extra, 'success' => true, 'status' => $status, 'message' => $message, 'errors' => null], $status);
}
