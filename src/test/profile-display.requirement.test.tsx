import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LaunchPanel } from "@/components/entry/LaunchPanel";

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  single: vi.fn(),
  eq: vi.fn(),
  select: vi.fn(),
  from: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: { getUser: mocks.getUser },
    from: mocks.from,
  },
}));

describe("Each account has its own display-name profile", () => {
  it("The welcome card shows the signed-in user's stored display name", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: { id: "user-1" } } });
    mocks.single.mockResolvedValue({ data: { display_name: "Aya Noor" } });
    mocks.eq.mockReturnValue({ single: mocks.single });
    mocks.select.mockReturnValue({ eq: mocks.eq });
    mocks.from.mockReturnValue({ select: mocks.select });

    render(<LaunchPanel product="crew" crewIndex={0} />);

    expect(await screen.findByText("Aya Noor")).toBeInTheDocument();
    expect(screen.getByText("AN")).toBeInTheDocument();
    expect(mocks.from).toHaveBeenCalledWith("profiles");
  });
});
