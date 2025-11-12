import UserDropdown from '@/components/layout/UserDropdown';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { SharedData } from '@/types';
import ArtworkController from '@/wayfinder/actions/App/Http/Controllers/ArtworkController';
import ThemeController from '@/wayfinder/actions/App/Http/Controllers/ThemeController';
import { Link, router, usePage } from '@inertiajs/react';
import { ChevronDown, Menu, ShoppingBag } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import CartController from '@/wayfinder/actions/App/Http/Controllers/CartController';

export default function MintedHeader() {
    const totalItems = usePage<SharedData>().props.carts.reduce((acc, cart) => acc + (cart.qty ?? 0), 0);
    const { url } = usePage();
    const categories = usePage<SharedData>().props.categoriesNoProducts || [];
    const [open, setOpen] = useState(false);
    const [accountOpen, setAccountOpen] = useState(false);
    const [shopByThemeOpen, setShopByThemeOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const handleLogout = (e: React.MouseEvent) => {
        e.preventDefault();
        router.post('/logout');
    };

    // Handle scrolling effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`sticky top-0 z-50 bg-white ${isScrolled ? 'shadow-sm' : ''}`}>
            {/* Top navigation bar with user nav and main tabs */}
            <div className="container mx-auto border-b px-4">
                <div className="hidden items-center justify-center py-2 md:flex md:justify-between">
                    <div className="flex-shrink-0">
                        <Link href="/" className="text-primary hover:text-primary/90 hidden text-2xl font-bold transition-colors md:block">
                            Yuhan <span className="text-3xl">.</span>
                            <span className="text-gray-600">Store</span>
                        </Link>
                    </div>
                    <NavigationMenu>
                        <NavigationMenuList className="flex space-x-8">

                            <NavigationMenuItem>
                                <NavigationMenuLink href={ArtworkController.index()} data-active={url === '/products'}>
                                    All Products
                                </NavigationMenuLink>
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavigationMenuTrigger className={'hover:bg-white data-[state=open]:bg-white'}>
                                    <NavigationMenuLink href={'#'} data-active={url.startsWith('/category')}>
                                        Shop by Category
                                    </NavigationMenuLink>
                                </NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <div className="grid w-[400px] grid-cols-2 gap-3 p-4">
                                        {categories
                                            .filter((category) => category.show_in_menu)
                                            .map((category) => (
                                                <Link
                                                    key={category.slug}
                                                    href={ThemeController.show({ slug: category.slug })}
                                                    className="flex items-center rounded-md p-2 transition-colors hover:bg-gray-50"
                                                >
                                                    {/* <div className="w-8 h-8 mr-2 rounded-md overflow-hidden bg-gray-100 flex items-center justify-center">
                              {category.icon ? (
                                <img src={category.icon} alt={category.name} className="w-6 h-6 object-contain" />
                              ) : (
                                <Grid className="w-4 h-4 text-gray-500" />
                              )}
                            </div> */}
                                                    <span>{category.name}</span>
                                                </Link>
                                            ))}
                                        <Link
                                            href="/themes"
                                            className="col-span-2 mt-2 flex items-center rounded-md border-t p-2 pt-3 transition-colors hover:bg-gray-50"
                                        >
                                            <span className="font-medium">View all themes →</span>
                                        </Link>
                                    </div>
                                </NavigationMenuContent>
                            </NavigationMenuItem>

                            {/*<NavigationMenuItem>*/}
                            {/*<NavigationMenuLink*/}
                            {/*    href={SubscribeController.plan()}*/}
                            {/*    data-active={url === "/subscribe/plan"}*/}
                            {/*  >*/}
                            {/*    Membership*/}
                            {/*  </NavigationMenuLink>*/}
                            {/*</NavigationMenuItem>*/}
                        </NavigationMenuList>
                    </NavigationMenu>

                    {/* User Navigation - only visible on desktop */}
                    <div className="hidden items-center space-x-4 md:flex">
                        <Link href="/cart" className="relative text-gray-700 transition-colors duration-300 hover:text-black">
                            <ShoppingBag className="cursor-pointer" size={20} />
                            {totalItems > 0 && (
                                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white">
                                    {totalItems}
                                </span>
                            )}
                        </Link>
                        <UserDropdown />
                    </div>
                </div>
                <div className="md:hidden">
                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild>
                            <button
                                type="button"
                                className="hover:text-primary inline-flex cursor-pointer items-center justify-center rounded-md p-2 text-gray-700 transition-colors hover:bg-gray-100"
                                aria-label="Open menu"
                            >
                                <Menu className="h-6 w-6" />
                            </button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-full p-0 sm:max-w-md">
                            <div className="flex h-full flex-col">
                                <SheetHeader className="border-b p-6">
                                    <SheetTitle className="text-left">
                                        <Link href="/" className="text-primary text-2xl font-bold">
                                            Yuhan<span className="text-3xl">.</span>
                                            <span className="text-gray-600">Store</span>
                                        </Link>
                                    </SheetTitle>
                                </SheetHeader>

                                <div className="flex-1 overflow-y-auto">
                                    <div className="p-6">
                                        <div className="space-y-8">
                                            {/* Main Navigation */}
                                            <div>
                                                <h3 className="mb-3 text-lg font-medium text-gray-900">Menu</h3>
                                                <div className="space-y-1">
                                                    <SheetClose asChild>
                                                        <Link
                                                            href="/"
                                                            className="hover:text-primary flex w-full items-center rounded-md px-3 py-2 text-base text-gray-700 transition-colors hover:bg-gray-50"
                                                        >
                                                            <span>Home</span>
                                                        </Link>
                                                    </SheetClose>
                                                    <SheetClose asChild>
                                                        <Link
                                                            href={ArtworkController.index()}
                                                            className="hover:text-primary flex w-full items-center rounded-md px-3 py-2 text-base text-gray-700 transition-colors hover:bg-gray-50"
                                                        >
                                                            <span>All Products</span>
                                                        </Link>
                                                    </SheetClose>
                                                    <div>
                                                        <Collapsible open={shopByThemeOpen} onOpenChange={setShopByThemeOpen} className="w-full">
                                                            <CollapsibleTrigger className="transition-color flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">
                                                                <div className="flex items-center">
                                                                    <span>Shop by Category</span>
                                                                </div>
                                                                <ChevronDown
                                                                    className={cn(['h-4 w-4 transition-transform', shopByThemeOpen && 'rotate-180'])}
                                                                />
                                                            </CollapsibleTrigger>
                                                            <CollapsibleContent className="mt-1 space-y-1 pl-4">
                                                                {categories
                                                                    .filter((category) => category.show_in_menu)
                                                                    .map((category) => (
                                                                        <SheetClose asChild key={category.slug}>
                                                                            <Link
                                                                                href={ThemeController.show({ slug: category.slug })}
                                                                                className="hover:text-primary block w-full rounded-md px-3 py-2 text-base text-gray-700 transition-colors hover:bg-gray-50"
                                                                            >
                                                                                {category.name}
                                                                            </Link>
                                                                        </SheetClose>
                                                                    ))}
                                                            </CollapsibleContent>
                                                        </Collapsible>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* User Navigation */}
                                            <div className="border-t border-gray-200 pt-6">
                                                <Collapsible open={accountOpen} onOpenChange={setAccountOpen} className="w-full">
                                                    <CollapsibleTrigger className="hover:text-primary flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2 text-base text-gray-700 transition-colors">
                                                        <div className="flex items-center">
                                                            <span className="font-medium">My Account</span>
                                                        </div>
                                                        <ChevronDown
                                                            className={cn(
                                                                'h-4 w-4 transition-transform duration-200',
                                                                accountOpen ? 'rotate-180' : '',
                                                            )}
                                                        />
                                                    </CollapsibleTrigger>
                                                    <CollapsibleContent className="mt-1 space-y-1 pl-4">
                                                        <SheetClose asChild>
                                                            <Link
                                                                href="/account"
                                                                className="hover:text-primary block w-full rounded-md px-3 py-2 text-base text-gray-700 transition-colors hover:bg-gray-50"
                                                            >
                                                                Account Management
                                                            </Link>
                                                        </SheetClose>
                                                        <SheetClose asChild>
                                                            <a
                                                                href="/admin"
                                                                className="hover:text-primary block w-full rounded-md px-3 py-2 text-base text-gray-700 transition-colors hover:bg-gray-50"
                                                            >
                                                                Admin Panel
                                                            </a>
                                                        </SheetClose>
                                                        <SheetClose asChild>
                                                            <button
                                                                onClick={handleLogout}
                                                                className="hover:text-primary block w-full rounded-md px-3 py-2 text-left text-base text-gray-700 transition-colors hover:bg-gray-50"
                                                            >
                                                                Logout
                                                            </button>
                                                        </SheetClose>
                                                    </CollapsibleContent>
                                                </Collapsible>

                                                <div className="mt-2 space-y-1">
                                                    <SheetClose asChild>
                                                        <Link
                                                            href={CartController.show()}
                                                            className="hover:text-primary flex items-center rounded-md px-3 py-2 text-base text-gray-700 transition-colors hover:bg-gray-50"
                                                        >
                                                            <span>Cart</span>
                                                        </Link>
                                                    </SheetClose>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-auto border-t border-gray-200 p-6">
                                    <SheetClose asChild>
                                        <Link
                                            href="/login"
                                            className="bg-primary hover:bg-primary/90 block w-full rounded-md px-4 py-2.5 text-center font-medium text-white transition-colors"
                                        >
                                            Sign In / Register
                                        </Link>
                                    </SheetClose>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
