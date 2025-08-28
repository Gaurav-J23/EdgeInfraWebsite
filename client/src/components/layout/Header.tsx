import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from "@/components/ui/navigation-menu";
import { navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";

export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/">
          <a className="text-2xl font-bold text-gray-900">EdgeInfra.Network</a>
        </Link>

        <NavigationMenu>
          <NavigationMenuList>
            {/* 🔽 Company Dropdown */}
            <NavigationMenuItem>
              <NavigationMenuTrigger>Company</NavigationMenuTrigger>
              <NavigationMenuContent className="bg-white p-4 shadow rounded-md">
                <ul className="flex flex-col gap-2">
                  <li>
                    <Link href="/about">
                      <NavigationMenuLink className="block px-2 py-1 text-sm text-gray-700 hover:underline">
                        About
                      </NavigationMenuLink>
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact">
                      <NavigationMenuLink className="block px-2 py-1 text-sm text-gray-700 hover:underline">
                        Contact
                      </NavigationMenuLink>
                    </Link>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Other Main Nav Links */}
            <NavigationMenuItem>
              <Link href="/provider">
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  Provider
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link href="/consumer">
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  Consumer
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link href="/security">
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  Security
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link href="/signon">
                <Button variant="default">Sign On</Button>
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  );
}
