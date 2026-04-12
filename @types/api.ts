declare global {
  interface SuccessResponse {
    success: true;
  }

  interface FailureResponse {
    reason?: string | null;
    success: false;
  }
}

export {};
