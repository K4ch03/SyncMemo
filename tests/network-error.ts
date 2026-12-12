import assert from "node:assert/strict";
import { isNetworkError, retryDelay } from "../lib/network-error";

assert.ok(isNetworkError(new TypeError("Failed to fetch")));
assert.ok(isNetworkError({ message: "TypeError: Failed to fetch", code: "" }));
assert.ok(isNetworkError({ message: "TypeError: Load failed" }));
assert.ok(isNetworkError({ message: "TypeError: NetworkError when attempting to fetch resource." }));
assert.ok(isNetworkError({ name: "AuthRetryableFetchError", message: "HTTP 503" }));
assert.ok(!isNetworkError({ name: "AuthApiError", message: "Invalid Refresh Token" }));
assert.ok(!isNetworkError({ message: "CONFLICT" }));
assert.ok(!isNetworkError(null));
assert.deepEqual([0, 1, 10].map(retryDelay), [2000, 4000, 30000]);
console.log("PASS network errors: browser variants, auth errors excluded, retry delay");
