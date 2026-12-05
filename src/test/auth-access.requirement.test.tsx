import { QueryClient } from "@tanstack/react-query";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { routeTree } from "@/routeTree.gen";

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  signInWithPassword: vi.fn(),
  onAuthStateChange: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      getUser: mocks.getUser,
      signInWithPassword: mocks.signInWithPassword,
      onAuthStateChange: mocks.onAuthStateChange,
    },
  },
}));

vi.mock("@/components/entry/ParticleField", () => ({ ParticleField: () => null }));

function appRouter() {
  return createRouter({ routeTree, context: { queryClient: new QueryClient() } });
}

describe("The platform opens only after signing in", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getUser.mockResolvedValue({ data: { user: null } });
    mocks.onAuthStateChange.mockReturnValue({ data: { subscription: { unsubscribe: vi.fn() } } });
  });

  it("A signed-out visitor who opens the home address is shown the sign-in page", async () => {
    const router = appRouter();
    await router.navigate({ to: "/" });
    render(<RouterProvider router={router} />);

    expect(await screen.findByRole("heading", { name: "Welcome back." })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/auth");
    expect(screen.queryByRole("button", { name: "Launch AMS" })).not.toBeInTheDocument();
  });

  it("An operator who uses an incorrect password stays on the sign-in page", async () => {
    mocks.signInWithPassword.mockResolvedValue({ error: { message: "Invalid login" } });
    const router = appRouter();
    await router.navigate({ to: "/auth" });
    render(<RouterProvider router={router} />);

    fireEvent.change(await screen.findByLabelText("Work email"), { target: { value: "operator@test.dev" } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "incorrect" } });
    fireEvent.click(screen.getByRole("button", { name: "Enter platform" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("The email or password is incorrect");
    expect(router.state.location.pathname).toBe("/auth");
  });
});
