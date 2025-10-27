<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\BuyProductRequest;
use App\Http\Requests\CreateProductRequest;
use App\Http\Requests\DeleteProductRequest;
use App\Http\Requests\EditProductRequest;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::all();  // ambil semua data produk dari DB
        return response()->json(['products' => $products]);  // kembalikan dalam bentuk JSON
    }

    public function BuyProduct(BuyProductRequest $request) {
        
        $data = $request->validated(); 

        $product = Product::find($data['id']);

        if (!$product) {
            return response()->json(['message' => 'Product not found'], 404);
        }

        if ($product->quantity < $data['quantity']) {
            return response()->json(['message' => 'Insufficient stock'], 400);
        }

        $product->quantity -= $data['quantity'];  

        $product->save();  

        return response()->json([
            'message' => 'Product purchased successfully',
            'product' => $product
        ], 200);
    }

    public function AddProducts(CreateProductRequest $request) {
        $user = $request->user();

        if (!$user || $user->user_type !== 'admin') {
            return response(['message' => 'unauthorized'], 401);
        }

        $data = $request->validated();

        // Create the product using the validated data
        $product = Product::create($data);

        return response(['message' => 'Product created successfully', 'data' => $product], 201);
    }

    public function DeleteProduct(DeleteProductRequest $request) {
        $user = $request->user();
        if (!$user || $user->user_type !== 'admin') {
            return response(['message' => $user], 401);
        }

        $data = $request->validated();

        $product = Product::find($data['id']);
        if (!$product) {
            return response(['message' => 'Product not found'], 404);
        }

        $product->delete();  
        return response(['message' => 'Product deleted successfully'], 200);   

    }

    public function EditProduct(EditProductRequest $request){
        $user = $request->user();

        if (!$user || $user->user_type !== 'admin') {
            return response(['message' => 'unauthorized'], 401);
        }
        
        $product = Product::find($request['id']);

        if (!$product) {
            return response(['message' => 'Product not found'], 404);
        }
                
        $data = $request->validated();

        $product->fill($data);
        $product->save();
        return response(['message' => 'Product updated successfully', 'data' => $product], 200);
    }
}