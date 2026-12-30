export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

export type CurrentUser = {
  id: string;
  email: string;
  displayName: string;
  /** Legacy primary-role code retained by the existing user API. */
  role?: number;
  roles: Array<"SUPER_ADMIN" | "ADMIN" | "DEVELOPER" | "END_USER">;
  status: number;
  timeZone: string;
  locale: string;
  theme: "system" | "light" | "dark";
  emailNotificationsEnabled: boolean;
  pushNotificationsEnabled: boolean;
  mustChangePassword?: boolean;
  onboardingCompletedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  token?: string;
  body?: unknown;
};

type ErrorBody = {
  error?: unknown;
  detail?: unknown;
  message?: unknown;
};

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

let unauthorizedHandler: (() => void) | null = null;
let handledUnauthorized = false;

export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler;
}

export function resetUnauthorizedHandling(): void {
  handledUnauthorized = false;
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const headers = new Headers({ Accept: "application/json" });
  if (options.body !== undefined) headers.set("Content-Type", "application/json");
  if (options.token) headers.set("Authorization", `Bearer ${options.token}`);

  const response = await fetch(path, {
    method: options.method ?? "GET",
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    cache: "no-store",
  });

  if (!response.ok) {
    const body = await readErrorBody(response);
    const message = errorMessage(body, response.status);
    if (response.status === 401 && options.token && !handledUnauthorized) {
      handledUnauthorized = true;
      unauthorizedHandler?.();
    }
    throw new ApiError(message, response.status);
  }

  return (await response.json()) as T;
}

async function readErrorBody(response: Response): Promise<ErrorBody | null> {
  try {
    return (await response.json()) as ErrorBody;
  } catch {
    return null;
  }
}

function errorMessage(body: ErrorBody | null, status: number): string {
  for (const candidate of [body?.error, body?.detail, body?.message]) {
    if (typeof candidate === "string" && candidate.trim()) return candidate;
  }
  return status === 401 ? "Your sign-in is no longer valid." : "The request could not be completed.";
}
