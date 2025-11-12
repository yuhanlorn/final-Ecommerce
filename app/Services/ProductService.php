<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Cart;
use App\Models\Product;
use App\Services\Contracts\ProductServiceInterface;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Pagination\LengthAwarePaginator;
use Str;

class ProductService implements ProductServiceInterface
{
    /**
     * Get a product by its slug
     *
     * @param string $slug The product slug
     * @return Product|null
     */
    public function getBySlug(string $slug): ?Product
    {
        return Product::where('slug', $slug)
            ->where('is_activated', true)
            ->with(['categories'])
            ->first();
    }

    /**
     * Get featured products
     *
     * @param string|null $type The product type filter
     * @param int $limit The number of products to return
     * @return Collection
     */
    public function getFeatured(?string $type = null, int $limit = 8): Collection
    {
        return Product::query()
            ->where('is_activated', true)
            ->where('is_trend', true)
            ->when($type, function ($query, $type) {
                return $query->where('product_type', $type);
            })
            ->with('categories')
            ->latest()
            ->take($limit)
            ->get();
    }

    /**
     * Get products on sale or with discounts
     *
     * @param string|null $type The product type filter
     * @param int $limit The number of products to return
     * @return Collection
     */
    public function getDiscounted(?string $type = null, int $limit = 8): Collection
    {
        return Product::query()
            ->where('is_activated', true)
            ->whereNotNull('discount')
            ->where('discount', '>', 0)
            ->where('price', '>', 0)
            ->when($type, function ($query, $type) {
                return $query->where('product_type', $type);
            })
            ->with('categories')
            ->latest()
            ->take($limit)
            ->get();
    }

    /**
     * Get all products with pagination
     *
     * @param string|null $type The product type filter
     * @param int $perPage The number of products per page
     * @return LengthAwarePaginator
     */
    public function getAllPaginated(?string $type = null, int $perPage = 12): LengthAwarePaginator
    {
        return Product::query()
            ->where('is_activated', true)
            ->when($type, function ($query, $type) {
                return $query->where('product_type', $type);
            })
            ->with('categories')
            ->latest()
            ->paginate($perPage);
    }

    /**
     * Get products by category
     *
     * @param int $categoryId The category ID
     * @param int $perPage The number of products per page
     * @return LengthAwarePaginator
     */
    public function getByCategoryPaginated(int $categoryId, int $perPage = 12): LengthAwarePaginator
    {
        return Product::query()
            ->where('is_activated', true)
            ->whereHas('categories', function ($query) use ($categoryId) {
                $query->where('categories.id', $categoryId);
            })
            ->orWhere('category_id', $categoryId)
            ->with('categories')
            ->latest()
            ->paginate($perPage);
    }

    /**
     * Get related products for a given product
     *
     * @param Product $product The product to find related products for
     * @param int $limit The number of products to return
     * @return Collection
     */
    public function getRelated(Product $product, int $limit = 4): Collection
    {
        // Get category IDs for the product
        $categoryIds = $product->categories->pluck('id')->toArray();

        if (empty($categoryIds)) {
            // If no categories, just return products of the same type
            return Product::query()
                ->where('is_activated', true)
                ->where('id', '!=', $product->id)
                ->where('product_type', $product->product_type)
                ->with('categories')
                ->inRandomOrder()
                ->take($limit)
                ->get();
        }

        // Find products in the same categories
        return Product::query()
            ->where('is_activated', true)
            ->where('id', '!=', $product->id)
            ->whereHas('categories', function ($query) use ($categoryIds) {
                $query->whereIn('categories.id', $categoryIds);
            })
            ->with('categories')
            ->inRandomOrder()
            ->take($limit)
            ->get();
    }

    public function cloneProduct(Product $record): Product
    {
        // Clone the product
        $clone = $record->replicate();
        $clone->name = $record->name . ' (Copy)';
        $clone->slug = $this->generateSlug($clone->name);
        $clone->is_activated = false; // Set the clone to inactive by default
        $clone->shopify_id = null;
        $clone->save();

        // Clone relationships and media
        $clone->categories()->attach($record->categories->pluck('id'));

        // Clone media collections
        foreach (['feature_image', 'gallery', 'downloadable_file'] as $collection) {
            foreach ($record->getMedia($collection) as $media) {
                $media->copy($clone, $collection);
            }
        }

        // Clone product metadata
        foreach ($record->productMetas as $meta) {
            $clone->meta($meta->key, $meta->value);
        }

        return $clone;
    }

    public function generateSlug(string $name): string
    {
        $baseSlug = Str::slug($name);
        $slug = $baseSlug;
        $count = 2;

        while (Product::withTrashed()->where('slug', $slug)->exists()) {
            $slug = $baseSlug . '-' . $count;
            ++$count;
        }

        return $slug;
    }

    /**
     * Calculate item discount based on product discount settings
     */
    public function calculateItemDiscount(Product|Cart $productOrCart): float
    {
        if ($productOrCart instanceof Product) {
            $product = $productOrCart;
        } else {
            $product = $productOrCart->product;
        }

        if ($product->discount_to && !Carbon::parse($product->discount_to)->isFuture()) {
            return 0;
        }

        return $productOrCart->price * ($product->discount / 100);
    }
}
