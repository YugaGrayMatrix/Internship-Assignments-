import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchSwiggyRestaurants, swiggy } from "../../Js/Ex6_Optional_chaining_&_coalescing/code.js";

const CODE_MODULE_PATH = "../../Js/Ex6_Optional_chaining_&_coalescing/code.js";

describe("code.js (Swiggy restaurant fetcher)", () => {
  let fetchMock;
  let logSpy;

  function makeResponse({ status = 200, payload = {} }) {
    return {
      status,
      ok: status >= 200 && status < 300,
      json: vi.fn().mockResolvedValue(payload),
    };
  }

  beforeEach(() => {
    vi.resetModules();
    logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
    fetchMock = vi.fn().mockResolvedValue(
      makeResponse({
        status: 200,
        payload: { data: { cards: [] } },
      })
    );
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    logSpy.mockRestore();
    vi.unstubAllGlobals();
  });

  it("exports fetchSwiggyRestaurants and the top-level swiggy promise", async () => {
    expect(typeof fetchSwiggyRestaurants).toBe("function");
    expect(swiggy).toBeInstanceOf(Promise);
    await expect(swiggy).resolves.toBeUndefined();

    const freshMod = await import(CODE_MODULE_PATH);
    expect(typeof freshMod.fetchSwiggyRestaurants).toBe("function");
    expect(freshMod.swiggy).toBeInstanceOf(Promise);
  });

  it("fetches with expected URL/headers and logs the first restaurant name", async () => {
    fetchMock.mockResolvedValueOnce(
      makeResponse({
        status: 200,
        payload: {
          data: {
            cards: [
              { card: { card: { id: "banner-1" } } },
              {
                card: {
                  card: {
                    gridElements: {
                      infoWithStyle: {
                        restaurants: [
                          { info: { name: "Golden Saffron" } },
                          { info: { name: "Marine Drive Cafe" } },
                        ],
                      },
                    },
                  },
                },
              },
            ],
          },
        },
      })
    );

    await fetchSwiggyRestaurants();

    expect(fetchMock).toHaveBeenCalledWith(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=18.9581934&lng=72.8320729&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        },
      }
    );
    expect(logSpy).toHaveBeenCalledWith("Golden Saffron");
  });

  it("logs fallback message when no matching restaurant card or empty list exists", async () => {
    fetchMock.mockResolvedValueOnce(
      makeResponse({
        status: 200,
        payload: {
          data: {
            cards: [
              {
                card: {
                  card: {
                    gridElements: {
                      infoWithStyle: { restaurants: [] },
                    },
                  },
                },
              },
            ],
          },
        },
      })
    );

    await fetchSwiggyRestaurants();
    expect(logSpy).toHaveBeenCalledWith("No restaurant is online");
  });

  it("throws an error when HTTP status is not 200", async () => {
    fetchMock.mockResolvedValueOnce(
      makeResponse({
        status: 404,
        payload: {},
      })
    );

    await expect(fetchSwiggyRestaurants()).rejects.toThrow(
      "HTTP error! Status: 404"
    );
  });
});
