export interface Post {
  id: string;
  /** URL slug. Kept identical to `id` so existing /posts/:id routes keep working. */
  slug?: string;
  title: string;
  excerpt: string;
  date: string;
  content: string; // Markdown-ready
  image: string;
  imageAlt?: string;
  tags: string[];
  /** Existing posts keep their hand-written value; new posts are calculated from content (about 200 words per minute). */
  readTime: string;
  seoTitle?: string;
  seoDescription?: string;
  /** Optional small badge shown over the thumbnail on the homepage. */
  category?: string;
}

const WORDS_PER_MINUTE = 200;

/** Reading time from the markdown body, with fenced code blocks counted at half weight. */
function calcReadTime(content: string): string {
  const prose = content.replace(/```[\s\S]*?```/g, (block) => {
    const words = block.split(/\s+/).filter(Boolean).length;
    return "x ".repeat(Math.round(words / 2));
  });
  const words = prose.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))} min read`;
}

type RawPost = Omit<Post, "readTime"> & { readTime?: string };

const rawPosts: RawPost[] = [
  {
    id: "gowra-api-tmdb-football",
    slug: "gowra-api-tmdb-football",
    category: "API",
    title: "gowra-api: A Small Backend for TMDB and Football Data",
    excerpt:
      "Why I run one small HTTP service for my apps: a keyless TMDB proxy and a football data API, with token access, short caches and notes on surviving a free-tier cold start.",
    date: "Dec 01, 2026",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop",
    imageAlt: "Server racks in a data centre",
    tags: ["API", "Caching", "Render", "TMDB"],
    seoTitle: "gowra-api: A Personal TMDB Proxy and Football Data API | Gowra's Blog",
    seoDescription:
      "How gowra-api works: a keyless TMDB proxy, a football data API with a folder listing, token access, short caches, safe paths and how client apps cope with a sleeping free-tier server.",
    content: `
My front-end projects kept needing the same two things: movie data from TMDB and football data for Goal4U. Putting a TMDB key in a browser bundle is a mistake, and calling a football source directly from every page is slow and fragile. So both go through one small service I run, **gowra-api** (version 2.0.0).

It is read-only. Every data call is a GET request, CORS is open, and the two data routes need an access token.

## 1. The TMDB proxy

\`GET /tmdb/{tmdb_path}\` forwards a request to The Movie Database v3 API and adds the server's own key. A front end calls \`/tmdb/movie/popular?page=1\` or \`/tmdb/search/movie?query=inception\` and never holds a TMDB key.

- Query parameters are forwarded unchanged (page, language, query, append_to_response).
- TMDB's own status codes and JSON bodies are passed through, so the client sees real errors.
- The \`api_key\` parameter on this service is my access token, not a TMDB key. Any other key is ignored.

## 2. The football data API

\`GET /goal4u-data/{file_path}\` returns one data file or image: matches, standings, scorers, team and player files. A path with no extension gets \`.json\` added, so \`.../PL/matches\` and \`.../PL/matches.json\` return the same file. \`GET /goal4u-data/_ls/{dir}\` lists a folder as name and type pairs.

Two small rules keep it safe and cheap:

- Paths containing \`..\` are rejected before anything is fetched.
- Files that change on match days are cached for 20 seconds. Everything else is cached for 5 minutes, and files over 2 MB are not held in memory.

## 3. Access tokens

Both data routes need a token on every request, as an \`Authorization: Bearer\` header or an \`x-api-key\` header. Where a header is impossible, such as an image tag, the token can go in the URL. The token is read from an environment variable and never committed. Goal4U goes further: its server adds the token, so the browser never sees it, and the build fails if the bundle contains it.

## 4. The free-tier cold start

The service runs on Render's free plan, which sleeps when idle. The first request after a quiet period can take 30 to 50 seconds. Two of my apps handle that differently:

- Goal4U repeats a request against a GitHub copy of the data if there is no answer within 10 seconds, then goes straight to GitHub for the next minute.
- ZiloPlay's client uses a 15-second timeout, fails over between servers on timeouts and server errors, remembers the working server, and resets that choice after an hour.

## 5. Docs for people and for AI assistants

The service publishes human docs at \`/docs\`, an OpenAPI spec at \`/openapi.json\` and a liveness check at \`/health\`. It also publishes \`/llms.txt\`, a plain-text description written so that an AI coding assistant can read it and write correct calls to the API.

## What I learned

A tiny shared backend removes a lot of repeated work, but only if its rules are written down: what needs a token, what is cached and for how long, and what happens when the server is asleep. Writing the clients to expect a slow first request mattered more than making the server fast.
`
  },
  // ───────────── New technical articles ─────────────
  {
    id: "reliable-browser-automation",
    slug: "reliable-browser-automation",
    category: "Automation",
    title: "Beyond Basic Web Scraping: Building Reliable Browser Automation",
    excerpt:
      "Exploring browser automation beyond simple scripts, including dynamic content, session management, pagination, retries and structured data extraction.",
    date: "Aug 31, 2026",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=2069&auto=format&fit=crop",
    imageAlt: "Code editor open on a monitor beside a browser window",
    tags: ["Python", "Playwright", "Automation", "Web Scraping"],
    seoTitle: "Reliable Browser Automation with Python and Playwright | Gowra's Blog",
    seoDescription:
      "How to move beyond basic scraping scripts: explicit waits, dynamic content, sessions, pagination, limited retries and failure-aware browser automation with Playwright.",
    content: `
Web scraping is often introduced as a simple process: send an HTTP request, extract some HTML and collect the required information.

However, modern websites are considerably more complicated.

Many applications rely on JavaScript rendering, dynamic content loading, pagination, authentication sessions and asynchronous network requests. A basic scraping script can work initially but become unreliable as soon as the website changes its behavior.

This is where browser automation becomes useful.

## 1. Understanding browser automation

Browser automation allows developers to interact with websites through an actual browser environment.

Tools such as Playwright make it possible to:
- Navigate between pages.
- Interact with buttons and forms.
- Wait for dynamically rendered elements.
- Extract structured information.
- Handle multiple pages.
- Capture screenshots and inspect browser behavior.

Unlike simple HTTP requests, browser automation can interact with the rendered application.

## 2. Why dynamic websites are challenging

Some common challenges include:

**Dynamic rendering:** Content may appear only after JavaScript execution.

**Pagination:** Results might be loaded through buttons, infinite scrolling or separate navigation pages.

**Timing issues:** Elements may not exist immediately after navigation.

**Session management:** Websites may require persistent cookies or authenticated browser sessions.

**Changing page structures:** Selectors can become unreliable after frontend updates.

## 3. Improving reliability with Playwright

A reliable automation workflow should use explicit waits instead of arbitrary sleep statements.

For example (setup: \`pip install playwright\` then \`playwright install chromium\`):

\`\`\`python
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()

    page.goto(
        "https://example.com",
        wait_until="domcontentloaded"
    )

    page.locator("h1").wait_for(
        state="visible",
        timeout=10000
    )

    title = page.locator("h1").inner_text()

    print(title)

    browser.close()
\`\`\`

This is a simplified example using a public demonstration URL. Production automation requires additional error handling, validation and resource cleanup.

## 4. Designing for failures

Automation should not assume every operation will succeed.

Useful practices include:
- Explicit timeouts.
- Controlled retry mechanisms.
- Structured logging.
- Session-state management.
- Input and output validation.
- Graceful recovery from navigation failures.

Retries should be limited and should not blindly repeat actions that could create duplicate operations.

## 5. What I learned

The biggest lesson is that successful automation is not simply about making a browser click buttons.

It is about understanding application behavior, managing state, handling unexpected conditions and producing consistent results.

## Conclusion

A good automation system should be predictable, observable and recoverable. Playwright provides the foundation, but engineering discipline makes the difference between a working demonstration and a maintainable automation system.
`,
  },
  {
    id: "web-authentication-session-management",
    slug: "web-authentication-session-management",
    category: "Security",
    title: "Understanding Modern Web Authentication and Session Management",
    excerpt:
      "A practical exploration of HTTP authentication, cookies, sessions, redirects, token expiration and debugging authentication workflows.",
    date: "Sep 14, 2026",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    imageAlt: "Digital padlock over glowing code representing web security",
    tags: ["HTTP", "Authentication", "OAuth", "Python", "Web Security"],
    seoTitle: "Web Authentication, Cookies and Session Management Explained | Gowra's Blog",
    seoDescription:
      "How HTTP authentication really works: cookies, server-side sessions, tokens, OAuth 2.0 concepts, redirects, and how to debug login flows with browser developer tools.",
    content: `
Authentication is one of the most important parts of modern web applications.

While logging into a website looks simple from the user's perspective, several technical processes happen behind the scenes.

Understanding these processes is particularly important when developing browser automation, API integrations and backend applications.

## 1. Authentication versus authorization

These concepts are related but different.

Authentication answers:

Who are you?

Authorization answers:

What are you allowed to access?

A user may successfully authenticate but still lack permission to access a particular resource.

Keeping these concepts separate makes application security easier to understand and maintain.

## 2. Understanding cookies and sessions

HTTP is fundamentally stateless.

Cookies and server-side sessions allow applications to maintain continuity between requests.

A typical workflow involves:

1. A user submits login credentials.
2. The server validates the credentials.
3. The application establishes a session.
4. The browser receives an appropriate session cookie.
5. Subsequent requests include that cookie.
6. The server validates the session before granting access.

Cookies should be configured with appropriate security attributes, including Secure, HttpOnly and SameSite where applicable.

## 3. Understanding tokens

Modern applications frequently use tokens for authentication and authorization.

Common concepts include:
- Access tokens.
- Refresh tokens.
- Token expiration.
- Token scopes.
- Bearer authentication.
- OAuth 2.0 authorization flows.

An expired token, invalid token and insufficient permission are different failure conditions.

Understanding the difference is essential when debugging API integrations.

## 4. Debugging authentication problems

Browser developer tools provide useful information.

The Network panel helps developers inspect:
- Request methods.
- HTTP response codes.
- Redirect chains.
- Request headers.
- Response headers.
- Cookie behavior.
- API response bodies.

One important lesson is that an HTTP 200 response does not necessarily mean the intended operation succeeded.

A server might return a login page or an application error page with a successful HTTP response.

Always validate the actual response content and expected application state.

## 5. Security considerations

Authentication testing should only be performed on systems you own or are explicitly authorized to test.

Never expose session cookies, access tokens, passwords or authentication screenshots in public repositories.

## Conclusion

Understanding authentication requires looking beyond login forms.

HTTP behavior, cookies, sessions, redirects and token lifecycle management are all essential concepts for developers building reliable web applications.
`,
  },
  {
    id: "rate-limits-anti-bot-api-reliability",
    slug: "rate-limits-anti-bot-api-reliability",
    category: "Reliability",
    title: "Handling Rate Limits, Anti-Bot Protection and Unreliable APIs",
    excerpt:
      "Understanding HTTP rate limits, transient failures, retries, backoff strategies and responsible API integration.",
    date: "Sep 28, 2026",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop",
    imageAlt: "Rows of server hardware in a data center with network cabling",
    tags: ["Python", "APIs", "HTTP", "Web Scraping", "Reliability"],
    seoTitle: "Rate Limits, Retries and Exponential Backoff for Reliable APIs | Gowra's Blog",
    seoDescription:
      "A practical guide to HTTP status codes, rate-limit headers, exponential backoff with jitter and responsible API integration when services are slow or restrictive.",
    content: `
An application can work perfectly during development and suddenly fail when exposed to real-world traffic.

Rate limits, network failures, temporary server errors and access restrictions are common reasons.

Learning how to handle these situations is an important part of backend engineering and automation development.

## 1. Understanding HTTP status codes

Some important response codes include:

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 400 | Bad request |
| 401 | Authentication required or invalid |
| 403 | Access forbidden |
| 404 | Resource not found |
| 429 | Too many requests |
| 500 | Internal server error |
| 502 | Bad gateway |
| 503 | Service unavailable |
| 504 | Gateway timeout |

These responses help identify whether a failure is caused by the request, authorization, rate limiting or server infrastructure.

## 2. Understanding rate limiting

Rate limiting controls how frequently a client can access a service.

For example, an API might allow a specific number of requests within a particular time window.

Developers should inspect rate-limit headers when provided.

Common headers include:
- Retry-After.
- X-RateLimit-Limit.
- X-RateLimit-Remaining.
- X-RateLimit-Reset.

The exact headers depend on the service.

## 3. Implementing exponential backoff

Repeatedly sending requests after failures can make an existing problem worse.

Exponential backoff increases the waiting period between retries.

Example:

\`\`\`python
import time
import random

def retry_delay(attempt):
    base_delay = 2 ** attempt
    jitter = random.uniform(0, 1)

    return min(base_delay + jitter, 60)

for attempt in range(5):
    try:
        # Perform an authorized API operation here.
        print("Attempt:", attempt + 1)
        break

    except Exception:
        if attempt == 4:
            raise

        time.sleep(retry_delay(attempt))
\`\`\`

This is a simplified retry pattern. Production implementations should distinguish retryable errors from permanent errors and respect server-provided Retry-After instructions.

## 4. Understanding anti-bot protection

Modern websites use different mechanisms to protect their infrastructure.

These can include:
- Request-rate monitoring.
- Browser integrity checks.
- Session validation.
- CAPTCHA challenges.
- IP reputation systems.
- Behavioral analysis.

A developer should distinguish between legitimate automation, documented API access and restricted activity.

When access is blocked, the correct approach is to respect the restriction and use an authorized API or obtain permission rather than attempting to defeat security controls.

## 5. Designing resilient integrations

Good integrations should include:
- Request timeouts.
- Rate-limit awareness.
- Limited retries.
- Error classification.
- Structured logging.
- Circuit breakers where appropriate.
- Fallback mechanisms.

## Conclusion

Reliability is not achieved by simply increasing request frequency or adding more retries.

It comes from understanding service behavior, respecting access limits and designing applications that can recover gracefully.
`,
  },
  {
    id: "structured-data-validation-pipelines",
    slug: "structured-data-validation-pipelines",
    category: "Data Engineering",
    title: "From Raw Web Data to Structured, Validated Data Pipelines",
    excerpt:
      "Turning inconsistent extracted information into predictable, validated data using Python, Pydantic v2 and structured JSON.",
    date: "Oct 12, 2026",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    imageAlt: "Analytics dashboard showing charts and structured data on a screen",
    tags: ["Python", "Pydantic", "JSON", "Data Engineering", "Automation"],
    seoTitle: "Validated Data Pipelines with Python and Pydantic v2 | Gowra's Blog",
    seoDescription:
      "Turn messy extracted data into dependable structured JSON: schema validation with Pydantic v2, normalization, invalid-record isolation and pipeline design.",
    content: `
Collecting information is only one part of a data-processing system.

Raw data is often incomplete, inconsistent or incorrectly formatted.

A reliable application needs to transform that information into a predictable structure before using it in other parts of the system.

This is where data validation becomes important.

## 1. The problem with raw data

Consider a simple example:

\`\`\`json
{
  "name": "Example User",
  "email": "user@example.com",
  "followers": "1500"
}
\`\`\`

The followers field is stored as a string rather than a number.

Other records might have missing email addresses, inconsistent field names or unexpected values.

Without validation, these differences can cause problems later.

## 2. Introducing Pydantic

Pydantic is a Python library for data validation and settings management.

It allows developers to define models and validate incoming information.

Example (install with \`pip install "pydantic[email]"\`, since \`EmailStr\` needs the email-validator package):

\`\`\`python
from pydantic import BaseModel, EmailStr, ConfigDict

class Profile(BaseModel):
    model_config = ConfigDict(
        extra="ignore"
    )

    name: str
    email: EmailStr
    followers: int

profile = Profile(
    name="Example User",
    email="user@example.com",
    followers="1500"
)

print(profile.model_dump())
\`\`\`

Pydantic can validate and convert compatible input values into the expected types.

## 3. Building a processing pipeline

A typical data pipeline can follow these stages:

1. Data collection.
2. Initial parsing.
3. Field normalization.
4. Schema validation.
5. Duplicate detection.
6. Error reporting.
7. Structured output generation.

Each stage should have a clearly defined responsibility.

## 4. Handling invalid records

Not every record will be valid.

Instead of allowing one incorrect record to stop an entire processing job, applications can isolate invalid records and report their validation errors.

This makes debugging considerably easier.

## 5. Why structured output matters

Structured data is easier to:
- Store in databases.
- Export to CSV and JSON.
- Send through REST APIs.
- Process with AI applications.
- Reuse across multiple services.

## Conclusion

Data collection produces information. Data validation makes that information dependable.

Pydantic and well-designed processing pipelines help bridge the gap between raw data and production-ready applications.
`,
  },
  {
    id: "recoverable-automation-systems",
    slug: "recoverable-automation-systems",
    category: "Reliability",
    title: "Making Automation Systems Recoverable: Retries, Checkpoints and Logging",
    excerpt:
      "Designing automation jobs that can survive interruptions, recover from failures and provide useful debugging information.",
    date: "Oct 26, 2026",
    image:
      "https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=1932&auto=format&fit=crop",
    imageAlt: "Dark terminal-style code on a screen showing log output",
    tags: ["Python", "Automation", "Logging", "Reliability", "Backend"],
    seoTitle: "Recoverable Automation: Checkpoints, Retries and Logging in Python | Gowra's Blog",
    seoDescription:
      "Design automation jobs that survive crashes and interruptions: checkpoints, limited retries, error classification and useful logging with Python's logging module.",
    content: `
One of the most important lessons in automation engineering is that failures are inevitable.

A network connection can disappear. A browser can crash. An API can temporarily become unavailable. A long-running process can be interrupted.

The real engineering challenge is making sure the entire workflow does not need to start again whenever something goes wrong.

## 1. Why simple automation scripts fail

A basic script often follows a sequential workflow:

- Start processing.
- Collect information.
- Transform the results.
- Save the output.
- Finish.

If the process stops halfway through, previously completed work may be lost.

For small scripts this might be acceptable, but it becomes inefficient when processing larger datasets.

## 2. Introducing checkpoints

A checkpoint records the progress of a processing job.

For example, instead of processing 1,000 records from the beginning every time, an application can record which records have already been completed.

A simple implementation:

\`\`\`python
import json
from pathlib import Path

CHECKPOINT = Path("checkpoint.json")

def save_checkpoint(index):
    CHECKPOINT.write_text(
        json.dumps({"last_completed": index})
    )

def load_checkpoint():
    if not CHECKPOINT.exists():
        return 0

    data = json.loads(
        CHECKPOINT.read_text()
    )

    return data.get("last_completed", 0)
\`\`\`

This is a basic illustration. Real systems should use atomic writes, validate checkpoint contents and consider concurrent execution.

## 3. Understanding retry strategies

Not every failure requires restarting an entire job.

Temporary network problems can often be handled through limited retries.

Permanent errors should be reported rather than repeatedly retried.

A good retry strategy considers:
- Error classification.
- Maximum retry attempts.
- Exponential backoff.
- Timeouts.
- Duplicate-operation risks.

## 4. Why logging matters

Logging provides visibility into what an application is doing.

Python's logging module supports different severity levels:

- DEBUG
- INFO
- WARNING
- ERROR
- CRITICAL

Example:

\`\`\`python
import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s"
)

logging.info("Automation started")
logging.warning("Temporary connection issue")
logging.error("Processing failed")
\`\`\`

Avoid logging passwords, access tokens, session cookies or private user information.

## 5. Designing for recovery

A maintainable automation system should ideally support:
- Resuming interrupted jobs.
- Tracking completed operations.
- Detecting duplicate processing.
- Isolating failed records.
- Generating execution summaries.
- Producing useful diagnostic logs.

## Conclusion

A script that works once is a starting point.

An automation system that can recover, report failures and continue safely is a much stronger engineering solution.
`,
  },
  {
    id: "multi-llm-automation-workflows",
    slug: "multi-llm-automation-workflows",
    category: "AI",
    title: "Building AI-Assisted Automation Workflows with Multiple LLM APIs",
    excerpt:
      "Exploring how to integrate different language model providers into Python applications using structured outputs, validation and provider abstraction.",
    date: "Nov 09, 2026",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop",
    imageAlt: "Abstract network of connected nodes representing AI model integrations",
    tags: ["Python", "AI", "OpenAI", "Gemini", "Groq", "Anthropic"],
    seoTitle: "Multi-Provider LLM Workflows in Python: Abstraction and Validation | Gowra's Blog",
    seoDescription:
      "Integrate OpenAI, Gemini, Groq and Anthropic models cleanly: provider interfaces, schema-validated structured outputs, failure handling and knowing when not to use an LLM.",
    content: `
Large language models have created new possibilities for software automation.

Instead of relying entirely on predefined rules, applications can now use AI to classify information, extract structured data, summarize content and support complex processing workflows.

However, building a reliable AI application requires more than connecting an API key.

## 1. Understanding different LLM providers

Developers have access to several model providers, including:

- OpenAI.
- Google Gemini.
- Groq.
- Anthropic.

Each provider offers different models, capabilities, pricing structures and API interfaces.

The best choice depends on the task, latency requirements, available context window and budget.

## 2. Separating application logic from model providers

A useful architecture keeps business logic independent of the underlying AI provider.

Instead of implementing the entire application around one API, create a provider interface.

For example:

\`\`\`python
from typing import Protocol

class LLMProvider(Protocol):

    def generate(
        self,
        prompt: str
    ) -> str:
        ...
\`\`\`

Different providers can implement this interface.

This makes it easier to change providers without rewriting the entire application.

## 3. Structured AI outputs

AI-generated text is not automatically valid application data.

For example, an application might request:

\`\`\`json
{
  "category": "technology",
  "confidence": 0.95,
  "summary": "Example summary"
}
\`\`\`

The application should validate the result before using it.

Pydantic can help ensure that returned data follows the expected schema.

## 4. Handling failures

AI applications need to consider:
- API timeouts.
- Rate limits.
- Invalid responses.
- Provider outages.
- Token limits.
- Unexpected model output.
- Increased API costs.

A fallback provider can improve availability, but the fallback should preserve compatible output requirements and validation rules.

## 5. Keeping AI workflows practical

Not every task needs an LLM.

Traditional Python functions are often faster, cheaper and more predictable for deterministic operations.

A good system combines:
- Conventional application logic.
- API integrations.
- AI-assisted interpretation.
- Structured validation.
- Human review where appropriate.

## Conclusion

The most useful AI applications are not necessarily the ones that use the most AI.

They are the ones that apply language models where they add genuine value while keeping the rest of the application reliable and predictable.
`,
  },
  {
    id: "reusable-frontends-for-automation-tools",
    slug: "reusable-frontends-for-automation-tools",
    category: "Frontend",
    title: "Designing Reusable Frontends for Automation Tools",
    excerpt:
      "Exploring frontend architecture for automation applications, including reusable React components, TypeScript, API integration and execution-status interfaces.",
    date: "Nov 23, 2026",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2055&auto=format&fit=crop",
    imageAlt: "Laptop showing a code editor next to a web application interface",
    tags: ["React", "TypeScript", "REST APIs", "Frontend Engineering", "UI/UX"],
    seoTitle: "Reusable React and TypeScript Frontends for Automation Tools | Gowra's Blog",
    seoDescription:
      "Frontend architecture for automation tools: separating UI from processing, reusable React components, typed job status models and clear execution feedback.",
    content: `
Automation applications are often developed with most of the attention focused on backend functionality.

The browser automation, APIs and processing logic receive attention, while the user interface becomes an afterthought.

However, a useful automation tool needs a frontend that communicates clearly with its underlying system.

## 1. Separating frontend and backend responsibilities

A maintainable application should separate its presentation layer from its processing logic.

A typical architecture might look like:

\`\`\`text
React / TypeScript Frontend
          |
          v
      REST API
          |
          v
    Backend Services
          |
          v
 Automation / Processing
          |
          v
 Database / File Storage
\`\`\`

The frontend should handle user interactions, input validation and status presentation.

The backend should handle processing, authentication, persistence and business logic.

## 2. Building reusable components

Instead of creating every screen independently, developers can create reusable components such as:

- Input forms.
- Configuration panels.
- Status indicators.
- Progress displays.
- Result tables.
- Error messages.
- Export controls.

This improves consistency and reduces duplicated code.

## 3. Why TypeScript matters

TypeScript helps catch certain mistakes before runtime.

For example:

\`\`\`typescript
type JobStatus =
  | "pending"
  | "running"
  | "completed"
  | "failed";

interface AutomationJob {
  id: string;
  status: JobStatus;
  processed: number;
  total: number;
}
\`\`\`

This creates a predictable structure for communication between frontend components and APIs.

## 4. Communicating execution status

Long-running automation tasks need clear feedback.

A user should be able to understand:
- Whether a job has started.
- Whether it is currently running.
- How much work has completed.
- Whether an error occurred.
- Where the final output can be accessed.

Depending on the application, polling, Server-Sent Events or WebSockets can be used to communicate status updates.

## 5. Improving the user experience

A professional interface should not simply expose backend configuration fields.

It should make complex operations understandable.

Useful design principles include:
- Clear input labels.
- Helpful validation messages.
- Visible loading states.
- Accessible controls.
- Responsive layouts.
- Meaningful empty states.
- Useful error recovery instructions.

## Conclusion

A good automation application combines a reliable backend with a frontend that makes its functionality accessible.

React and TypeScript provide a strong foundation for building interfaces that are reusable, maintainable and easy to operate.
`,
  },
  // ───────────── Existing posts (unchanged) ─────────────
  {
    id: "serverless-caching",
    category: "Automation",
    title: "Reducing API Costs with GitHub Actions",
    excerpt: "How I automated serverless caching for Goal4u to bypass API limits.",
    date: "Jun 20, 2025",
    readTime: "4 min read",
    image: "https://www.winwire.com/wp-content/uploads/2024/10/Github-Actions.webp",
    tags: ["Python", "Automation", "GitHub"],
    content: `
The sports API for Goal4u had strict rate limits. To optimize requests, I implemented **serverless caching** with Python scripts triggered via GitHub Actions.

## Workflow

- Python script fetches API data hourly (CRON job)
- Data is stored in JSON format
- Frontend fetches cached data, reducing API calls

This approach improved speed and reduced server dependency.
`
  },
  {
    id: "goal4u-analytics",
    category: "Case Study",
    title: "Building a Football Analytics Platform (Goal4u)",
    excerpt: "React-based sports analytics app with real-time data and responsive design.",
    date: "Dec 10, 2024",
    readTime: "6 min read",
    image: "/goal4u-home.png",
    tags: ["React", "Tailwind", "Data"],
    content: `
Goal4u visualizes football stats with **React** and **Tailwind CSS**.

## Real-Time Data Handling

- Separated Live vs Historical data
- Custom hook \`useMatchData\` with exponential backoff

## Mobile-First UI

- Multi-column dashboard on desktop
- Stacked swipeable cards on mobile
`
  },
  {
    id: "ziloplay-movie-api",
    category: "Project Deep-Dive",
    title: "Dynamic Movie Discovery with React (ZiloPlay)",
    excerpt: "Movie discovery app leveraging TMDB API and smooth UI transitions.",
    date: "Oct 05, 2025",
    readTime: "3 min read",
    image: "/ziloplay-home.png",
    tags: ["React", "API", "UI/UX"],
    content: `
ZiloPlay is a movie discovery app using TMDB API. It provides a Netflix-like browsing experience.

## Navigation & State

- React Router v6 for routing
- Scroll restoration with session storage

## Image Optimization

- Custom Image component with low-res placeholder
- Prevents layout shifts (CLS)
`
  },
  {
    id: "ai-automation-workflows",
    title: "Automating Web Tasks with AI and Python",
    excerpt: "Using Python scripts + AI for repetitive workflow automation.",
    date: "May 12, 2025",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop",
    tags: ["Python", "AI", "Automation"],
    content: `
I automated blog summaries and data scraping using Python + AI.

## LLM Summaries

- Script sends project README to LLM API
- Generates concise summaries
- Updates portfolio data automatically

## Web Scraping

- Collected agricultural data
- Parsed tables with BeautifulSoup and Selenium
- Stored clean CSV
`
  },
  {
    id: "seo-strategies-for-content",
    title: "Boosting Organic Traffic with SEO-First Design",
    excerpt: "Semantic HTML, dynamic sitemaps and metadata practices for SEO-first React sites.",
    date: "Aug 01, 2025",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=2074&auto=format&fit=crop",
    tags: ["SEO", "Design", "Growth"],
    content: `
SEO-first design improves indexing and traffic.

## Semantic HTML

- Single H1 per page
- Nested H2/H3
- Use of <article>, <section>, <aside>

## Dynamic Sitemap

- Generated sitemap.xml post-build
- Iterates through all dynamic routes
`
  },
  {
    id: "react-typescript-best-practices",
    title: "React + TypeScript Best Practices",
    excerpt: "Type safety and state management tips for React projects.",
    date: "Nov 20, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=2031&auto=format&fit=crop",
    tags: ["TypeScript", "React", "Code Quality"],
    content: `
Switching to TypeScript improved productivity and reduced runtime errors.

## Strict Prop Typing

- Use explicit interfaces
- Avoid 'any'
- Compile-time safety

## Union Types for State

- Status = 'idle' | 'loading' | 'success' | 'error'
- Prevents impossible states
`
  },
  {
    id: "serverless-api-design",
    title: "Designing Serverless APIs for Portfolio Projects",
    excerpt: "Python serverless endpoints for Goal4u with stateless architecture.",
    date: "Mar 05, 2025",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop",
    tags: ["Serverless", "Python", "API"],
    content: `
Serverless endpoints reduce cost and maintenance.

## Python Functions

- Run only on request
- Combine multiple API data sources

## Stateless Design

- Each request self-contained
- Uses proper HTTP methods and status codes
`
  },
  {
    id: "yolov5-hand-gesture",
    title: "Real-Time Hand Gesture Detection with YOLOv5",
    excerpt: "AI CV project detecting hand gestures via webcam feed.",
    date: "Feb 25, 2025",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=1932&auto=format&fit=crop",
    tags: ["AI", "Computer Vision", "Python"],
    content: `
Trained YOLOv5 to detect 'Thumbs Up', 'Peace', 'Stop' gestures.

## Data Collection

- Recorded videos
- Extracted frames
- Annotated with LabelImg

## Model Training

- PyTorch transfer learning
- Pre-trained YOLOv5s fine-tuned
`
  },
  {
    id: "portfolio-optimization",
    title: "Building a Remote-Ready Portfolio with React & Tailwind",
    excerpt: "Component-based React + Tailwind portfolio designed for recruiters.",
    date: "Aug 10, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2055&auto=format&fit=crop",
    tags: ["React", "Portfolio", "Career"],
    content: `
Portfolio as a product showcasing skills in React, Tailwind, and SEO.

## Component Architecture

- Hero, Skills, Projects as separate components
- Consistent design with Tailwind

## Accessibility

- Alt text for images
- Keyboard navigable
- Proper color contrast
`
  },
  {
    id: "pnp-ecommerce-architecture",
    title: "Engineering PNP: A Production-Grade Next.js E-Commerce Platform",
    excerpt: "How my friend Mohith and I built a highly scalable, full-stack web application with a 3-tier RBAC system using Next.js 16 and Supabase.",
    date: "Apr 02, 2026",
    readTime: "8 min read",
    image: "/pnp.png",
    tags: ["Next.js", "Supabase", "E-Commerce", "Architecture"],
    content: `
PNP (Pachadlu & Pindivantalu) has evolved from a basic Next.js app into a production-grade, full-stack e-commerce platform. Built in collaboration with my friend **Ch.Mohith Sankar**, this project perfectly captures authentic Andhra heritage while running on a highly scalable, modern web architecture.

Here is a breakdown of how we engineered the platform.

## 1. The Core Technology Stack

We utilized the cutting edge of modern web development:
* **Framework:** Next.js 16 (App Router) for Server-Side Rendering (SSR) and blistering fast performance.
* **Styling:** Tailwind CSS, utilizing a custom "Heritage Palette" (Deep Reds, Oranges, and warm Beige) to create a premium aesthetic.
* **Database & Auth:** Supabase (PostgreSQL), handling secure user authentication, product catalogs, and order management.
* **State Management:** Zustand, providing a lightweight, lightning-fast global state for the shopping cart.
* **Hosting:** Netlify with automated CI/CD linked directly to our GitHub.

## 2. The 3-Tier Architecture

We engineered a secure, role-based access control (RBAC) system. When a user logs in, Supabase checks their role and routes them to an entirely different experience:
* **Customers:** Directed to the main storefront to browse and shop.
* **Super Admins:** Directed to the secure \`/dashboard\` to manage the business.
* **Delivery Staff:** Directed to a specialized \`/queue\` to handle local dispatch.

## 3. The Customer Experience (Frontend)

The public-facing site is optimized for conversion and mobile responsiveness. We built a custom, wide-format Login/Register page that prevents annoying desktop scrolling, featuring live form validation.

**Dynamic Product Pages:**
* Interactive variant selectors (250g, 500g, 1kg) that dynamically recalculate discounted prices.
* A storytelling UI with tabbed sections for Story, Ingredients, and Reviews.
* A frictionless cart managed via Zustand, allowing users to add/remove items instantly without waiting for database loads.

## 4. The Admin Engine (Backend Dashboard)

Instead of relying on a third-party tool like Shopify, we built a custom CRM/Inventory manager protected from the public. 
* **Inventory Vault:** Tracks stock levels, pricing, and product details.
* **Orders Hub:** Manages incoming orders and fulfillments.
* **User Management:** Tracks customer data and assigns secure roles.

## 5. Production Readiness & SEO

We didn't just write code; we prepared the site for the real world. Every single product has its own server-generated OpenGraph (OG) metadata. When shared on WhatsApp or Twitter, it renders a beautiful preview card with the exact product image, title, and price. 

We also built a dynamic \`sitemap.ts\` that automatically updates when we add new products, and a \`robots.ts\` file that acts as a firewall to keep Google out of our private admin pages.
    `
  },
  {
    id: "agentic-portfolio-ai-chatbot",
    title: "Building an Agentic Portfolio: AI Chatbot & Automated Dev Logs",
    excerpt: "How I turned my static portfolio into a living AI agent using GitHub Actions, Groq (Llama 3.1), and Supabase.",
    date: "Apr 02, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop",
    tags: ["AI", "Supabase", "Automation", "React"],
    content: `
Most developer portfolios are static. I wanted to build something dynamic—a portfolio that automatically updates itself and can actually *talk* to recruiters. 

Here is how I engineered an **Agentic Portfolio** with an automated Dev Logger pipeline and an interactive AI twin.

## Phase 1: The Automated AI Dev Logger
I wanted a system that writes my work updates for me. I built a custom **GitHub Action** that triggers every time I push code to my repository. 
* It extracts the raw \`git diff\` from the commit.
* It sends that code diff to the **Groq API** running the blazing-fast \`Llama-3.1-8b-instant\` model.
* The AI acts as a technical writer, translating the raw code changes into a punchy, professional 1-sentence developer log.

## Phase 2: The Memory Bank (Supabase)
To give my AI a permanent memory, I integrated **Supabase**. Instead of just printing the generated logs to the console, my GitHub Action inserts a short summary into a \`dev_logs\` PostgreSQL table using a Service Role key that only exists in GitHub Secrets. 

Now, I have an automated, database-backed timeline of my exact technical growth, completely hands-free.

## Phase 3: The Recruiter Chatbot (AI Twin)
To make this data interactive, I built a chatbot that sits in the corner of the portfolio and answers questions about my background, projects, posts and recent activity.

When a visitor asks a question:
1. The browser sends only the conversation to a **Netlify Function**.
2. The function validates the input, applies rate limits and builds the system prompt on the server from the same data the site renders.
3. It fetches the latest log summaries through a restricted public Supabase view and treats them as untrusted data.
4. It calls Groq with a server-side API key and returns only the answer.

## What I got wrong the first time (security update, Nov 2026)
My first version called Groq directly from the browser, which meant the API key was embedded in the public JavaScript bundle, and it stored the raw \`git diff\` in a table the site could read. An audit caught both. The fixes:

- The Groq key moved to server-side environment variables and the old key must be treated as compromised and rotated.
- The logger no longer stores diffs at all. It redacts secrets, truncates the diff, sends it to the model from the CI runner and stores a validated one-line summary keyed by commit SHA.
- Public reads go through a view that exposes only approved columns, with Row Level Security enabled on the base table.
- The workflow reads the diff from git itself rather than passing it through \`$GITHUB_ENV\`, which broke on large diffs.

Writing this down is the point: the architecture is only worth showing if its failure modes are understood.
`
  },
];

/** Newest first, so the index, the year groups and the Newer / Older links all agree. */
export const posts: Post[] = rawPosts
  .map((p) => ({ ...p, readTime: p.readTime ?? calcReadTime(p.content) }))
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
/** Posts shown on the home page: the ones that document real projects, in this order. The full list lives on /posts. */
export const featuredPostIds = [
  "gowra-api-tmdb-football",
  "agentic-portfolio-ai-chatbot",
  "pnp-ecommerce-architecture",
  "serverless-caching",
  "goal4u-analytics",
];
