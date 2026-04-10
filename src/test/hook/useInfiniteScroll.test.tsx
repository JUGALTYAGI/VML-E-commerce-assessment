import { renderHook } from "@testing-library/react";
import { vi } from "vitest";
import { useInfiniteScroll } from "../../hooks/useInfiniteScroll";

describe("useInfiniteScroll", () => {
  let observeMock: ReturnType<typeof vi.fn>;
  let disconnectMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    observeMock = vi.fn();
    disconnectMock = vi.fn();

    globalThis.IntersectionObserver = vi.fn((callback) => ({
      observe: observeMock,
      disconnect: disconnectMock,
      unobserve: vi.fn(),
      takeRecords: vi.fn(),
      root: null,
      rootMargin: "",
      thresholds: [],
    })) as any;
  });

  it("initializes IntersectionObserver", () => {
    const loadMore = vi.fn();

    renderHook(() =>
      useInfiniteScroll({
        hasMore: true,
        loadMore,
      })
    );

    expect(globalThis.IntersectionObserver).toHaveBeenCalled();
  });

  it("returns a ref object", () => {
    const loadMore = vi.fn();

    const { result } = renderHook(() =>
      useInfiniteScroll({
        hasMore: true,
        loadMore,
      })
    );

    expect(result.current).toBeDefined();
  });

  it("disconnects observer on unmount", () => {
    const loadMore = vi.fn();

    const { unmount } = renderHook(() =>
      useInfiniteScroll({
        hasMore: true,
        loadMore,
      })
    );

    unmount();

    expect(disconnectMock).toHaveBeenCalled();
  });
});
