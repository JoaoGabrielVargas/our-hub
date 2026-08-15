import { NavLink } from "react-router-dom";
import { navigationItems } from "@/router/navigation";

export function Sidebar() {
  return (
    <aside className="w-60 shrink-0 border-r  border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="flex h-full flex-col">
        <div className="h-14 border-b px-6">
          <div className="flex h-full items-center">
            <span className="font-semibold">Our Hub</span>
          </div>
        </div>

        <nav className="flex-1 p-3">
          <div className="flex flex-col gap-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    [
                      "flex items-center gap-3 rounded-md px-3 py-2 text-sm",
                      "transition-colors",
                      isActive
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    ].join(" ")
                  }
                >
                  <Icon className="size-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>
      </div>
    </aside>
  );
}