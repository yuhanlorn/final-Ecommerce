<?php

declare(strict_types=1);

namespace App\Services\Contracts;

use App\Models\Cart;
use App\Models\Product;
use App\Services\ProductService;
use Illuminate\Container\Attributes\Bind;
use Illuminate\Container\Attributes\Singleton;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Pagination\LengthAwarePaginator;

#[Bind(ProductService::class)]
#[Singleton]
interface ProductServiceInterface
{
    /**
     * Get featured products
     *
     * @param string|null $type The product type filter
     * @param int $limit The number of products to return
     * @return Collection
     */
    public function getFeatured(?string $type = null, int $limit = 8): Collection;

    /**
     * Get products on sale or with discounts
     *
     * @param string|null $type The product type filter
     * @param int $limit The number of products to return
     * @return Collection
     */
    public function getDiscounted(?string $type = null, int $limit = 8): Collection;

    public function getAllPaginated(?string $type = null, int $perPage = 12): LengthAwarePaginator;

    /**
     * Get products by category
     *
     * @param int $categoryId The category ID
     * @param int $perPage The number of products per page
     * @return LengthAwarePaginator
     */
    public function getByCategoryPaginated(int $categoryId, int $perPage = 12): LengthAwarePaginator;


    /**
     * Get related products for a given product
     *
     * @param Product $product The product to find related products for
     * @param int $limit The number of products to return
     * @return Collection
     */
    public function getRelated(Product $product, int $limit = 4): Collection;

    public function calculateItemDiscount(Product|Cart $product): float;
}
