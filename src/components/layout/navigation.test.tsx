import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { isActivePath, navigation } from "@/config/navigation";

import { MobileNav } from "./mobile-nav";
import { SidebarNav } from "./sidebar-nav";

const usePathname = vi.hoisted(() => vi.fn<() => string>());
vi.mock("next/navigation", () => ({ usePathname }));

beforeEach(() => {
  usePathname.mockReturnValue("/system");
});

describe("isActivePath", () => {
  it("matches the page and its children, but not lookalikes", () => {
    expect(isActivePath("/system", "/system")).toBe(true);
    expect(isActivePath("/system/logs", "/system")).toBe(true);
    expect(isActivePath("/systematic", "/system")).toBe(false);
    expect(isActivePath("/system", "/")).toBe(false);
  });
});

describe("SidebarNav", () => {
  it("renders every link and marks only the current page", () => {
    render(<SidebarNav />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(navigation.flatMap((s) => s.items).length);
    expect(
      links.filter((link) => link.getAttribute("aria-current") === "page"),
    ).toEqual([screen.getByRole("link", { name: "System status" })]);
  });
});

describe("MobileNav", () => {
  it("opens, then closes after a link is followed", async () => {
    const user = userEvent.setup();
    render(<MobileNav />);
    await user.click(screen.getByRole("button", { name: "Open navigation" }));

    const link = screen.getByRole("link", { name: "System status" });
    link.addEventListener("click", (event) => event.preventDefault());
    await user.click(link);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
