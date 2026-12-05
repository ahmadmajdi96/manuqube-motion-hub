import { QueryClient } from "@tanstack/react-query";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { routeTree } from "@/routeTree.gen";

const mocks = vi.hoisted(() => ({
  signedIn: false,
  getUser: vi.fn(),
  signInWithPassword: vi.fn(),
  onAuthStateChange: vi.fn(),
  from: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      getUser: mocks.getUser,
      signInWithPassword: mocks.signInWithPassword,
      onAuthStateChange: mocks.onAuthStateChange,
    },
    from: mocks.from,
  },
}));

vi.mock("@/components/entry/ParticleField", () => ({ ParticleField: () => null }));

describe("The color mode chosen at sign-in carries into the platform", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.signedIn = false;
    localStorage.clear();
    document.documentElement.classList.remove("light");
    mocks.getUser.mockImplementation(async () => ({
      data: { user: mocks.signedIn ? { id: "operator-1" } : null },
    }));
    mocks.signInWithPassword.mockImplementation(async () => {
      mocks.signedIn = true;
      return { error: null };
    });
    mocks.onAuthStateChange.mockReturnValue({
      data: { subscription: { unsubscribe: vi.fn() } },
    });
    const single = vi.fn().mockResolvedValue({ data: { display_name: "Aya Noor" } });
    const eq = vi.fn().mockReturnValue({ single });
    const select = vi.fn().mockReturnValue({ eq });
    mocks.from.mockReturnValue({ select });
  });

  it("An operator who chooses light mode at sign-in sees light mode on the platform", async () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    await router.navigate({ to: "/auth" });
    render(<RouterProvider router={router} />);

    fireEvent.click(await screen.findByRole("button", { name: "Switch to light mode" }));
    expect(localStorage.getItem("mq-theme")).toBe("light");

    fireEvent.change(screen.getByLabelText("Work email"), { target: { value: "operator@test.dev" } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "correct-password" } });
    fireEvent.click(screen.getByRole("button", { name: "Enter platform" }));

    expect(await screen.findByRole("heading", { name: "One plant. One mind." })).toBeInTheDocument();
    await waitFor(() => expect(router.state.location.pathname).toBe("/"));
    expect(localStorage.getItem("mq-theme")).toBe("light");
    expect(document.documentElement).toHaveClass("light");
    expect(screen.getByRole("button", { name: "Switch to dark mode" })).toBeInTheDocument();
  });
});
