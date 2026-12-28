"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { headerNav } from "@/modules/site/domain/site"
import { cn } from "@/shared/lib/utils"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/shared/ui/navigation-menu"

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/"
  }
  if (href === "/tractaments/") {
    return pathname === "/tractaments/"
  }
  return pathname === href || pathname.startsWith(href)
}

function isGroupActive(pathname: string, items: readonly { href: string }[]) {
  return items.some((item) => isActivePath(pathname, item.href))
}

export function SiteNav() {
  const pathname = usePathname()

  return (
    <NavigationMenu
      align="center"
      aria-label="Navegació principal"
      className="hidden flex-none lg:flex"
    >
      <NavigationMenuList className="gap-1">
        {headerNav.groups.map((group) => (
          <NavigationMenuItem key={group.label}>
            <NavigationMenuTrigger
              className={cn(
                "bg-transparent text-foreground/80 hover:bg-muted hover:text-primary",
                isGroupActive(pathname, group.items) && "text-primary"
              )}
            >
              {group.label}
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-80 gap-1">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <NavigationMenuLink
                      render={<Link href={item.href} />}
                      active={isActivePath(pathname, item.href)}
                      closeOnClick
                      className="flex-col items-start gap-1"
                    >
                      <span className="font-semibold text-foreground">
                        {item.label}
                      </span>
                      <span className="text-muted-foreground">
                        {item.description}
                      </span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
        {headerNav.links.map((item) => (
          <NavigationMenuItem key={item.href}>
            <NavigationMenuLink
              render={<Link href={item.href} />}
              active={isActivePath(pathname, item.href)}
              closeOnClick
              className={cn(
                navigationMenuTriggerStyle(),
                "bg-transparent text-foreground/80 hover:text-primary"
              )}
            >
              {item.label}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}
