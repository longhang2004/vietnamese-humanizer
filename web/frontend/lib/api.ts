import {
  ContributionRequest,
  ContributionResponse,
  HealthResponse,
  LintResponse,
  PatternsResponse,
  RewriteOptions,
  RewriteResponse,
  ReviewAssignmentResponse,
  ReviewVoteRequest,
  ReviewVoteResponse,
  SkillsResponse,
} from "./types";

const rawBase = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";
const API_BASE = rawBase.replace(/\/+$/, "");
let healthRequest: Promise<HealthResponse> | null = null;

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let errorDetail = `Chưa thực hiện được yêu cầu (HTTP ${res.status}).`;
    try {
      const data = await res.json();
      if (typeof data.detail === "string" && data.detail.trim()) {
        errorDetail = data.detail;
      }
    } catch {
      // JSON parse error fallback
    }
    throw new ApiError(errorDetail, res.status);
  }
  return res.json();
}

export async function fetchHealth(): Promise<HealthResponse> {
  if (!healthRequest) {
    healthRequest = fetch(`${API_BASE}/api/health`).then((res) =>
      handleResponse<HealthResponse>(res),
    );
  }
  return healthRequest;
}

export async function lintText(
  text: string,
  skills?: string[],
  protectedTerms?: string[],
): Promise<LintResponse> {
  const payload: {
    text: string;
    skills?: string[];
    protected_terms?: string[];
  } = { text, skills };
  if (protectedTerms && protectedTerms.length > 0) {
    payload.protected_terms = protectedTerms;
  }
  const res = await fetch(`${API_BASE}/api/lint`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse<LintResponse>(res);
}

export async function fetchPatterns(): Promise<PatternsResponse> {
  const res = await fetch(`${API_BASE}/api/patterns`);
  return handleResponse<PatternsResponse>(res);
}

export async function fetchSkills(): Promise<SkillsResponse> {
  const res = await fetch(`${API_BASE}/api/skills`);
  return handleResponse<SkillsResponse>(res);
}

export async function rewriteText(
  text: string,
  skill: string = "humanizer-vi",
  issueIds?: string[],
  options: RewriteOptions = {},
): Promise<RewriteResponse> {
  const res = await fetch(`${API_BASE}/api/rewrite`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, skill, issue_ids: issueIds, ...options }),
  });
  return handleResponse<RewriteResponse>(res);
}

export async function submitContribution(
  data: ContributionRequest,
): Promise<ContributionResponse> {
  const res = await fetch(`${API_BASE}/api/contributions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse<ContributionResponse>(res);
}

export async function fetchReviewAssignment(
  sessionId?: string,
): Promise<ReviewAssignmentResponse> {
  const res = await fetch(`${API_BASE}/api/ab-review/assignments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionId }),
  });
  return handleResponse<ReviewAssignmentResponse>(res);
}

export async function submitReviewVote(
  data: ReviewVoteRequest,
): Promise<ReviewVoteResponse> {
  const res = await fetch(`${API_BASE}/api/ab-review/votes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse<ReviewVoteResponse>(res);
}
