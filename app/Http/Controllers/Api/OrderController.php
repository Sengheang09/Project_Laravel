<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function index()
    {
        return response()->json(
            Order::with('items')->latest()->get()
        );
    }

    public function show(Order $order)
    {
        return response()->json(
            $order->load('items')
        );
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'email' => 'nullable|email|max:150',
            'phone' => 'required|string|max:50',
            'address' => 'required|string',
            'payment_method' => 'required|string|in:cod,aba',
            'items' => 'required|array|min:1',
            'items.*.id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
        ]);

        return DB::transaction(function () use ($data) {
            $total = 0;
            $productIds = collect($data['items'])->pluck('id');
            $products = Product::whereIn('id', $productIds)->get();

            foreach ($data['items'] as $item) {
                $product = $products->firstWhere('id', $item['id']);
                $total += $product->price * $item['quantity'];
            }

            $order = Order::create([
                'first_name' => $data['first_name'],
                'last_name' => $data['last_name'],
                'email' => $data['email'] ?? null,
                'phone' => $data['phone'],
                'address' => $data['address'],
                'payment_method' => $data['payment_method'],
                'total' => $total,
                'status' => 'pending',
            ]);

            foreach ($data['items'] as $item) {
                $product = $products->firstWhere('id', $item['id']);

                $order->items()->create([
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'price' => $product->price,
                    'quantity' => $item['quantity'],
                    'subtotal' => $product->price * $item['quantity'],
                ]);
            }

            return response()->json([
                'message' => 'Order created successfully',
                'order' => $order->load('items'),
            ], 201);
        });
    }

    public function updateStatus(Request $request, Order $order)
    {
        $data = $request->validate([
            'status' => 'required|in:pending,processing,completed,cancelled',
        ]);

        $order->update([
            'status' => $data['status'],
        ]);

        return response()->json([
            'message' => 'Order status updated',
            'order' => $order,
        ]);
    }
}