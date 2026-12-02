import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  const response = await worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  return { response, html: await response.text() };
}

async function askAssistant(question) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("assistant-test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  const response = await worker.fetch(
    new Request("http://localhost/api/portfolio-assistant", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: question }] }),
    }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  return { response, json: await response.json() };
}

test("renders portfolio metadata and primary positioning", async () => {
  const { response, html } = await render();

  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^text\/html\b/i,
  );
  assert.match(html, /<title>Usaid Ahmed - AI Engineer &amp; Product Builder<\/title>/i);
  assert.match(html, /Intelligence,/i);
  assert.match(html, /engineered into/i);
  assert.match(html, /Career in numbers/i);
  assert.match(html, /25\+ Technologies across AI &amp; product/i);
  assert.match(html, /usaid-cartoon-hero-v2\.png/i);
  assert.match(html, /Book a 30-minute call/i);
  assert.match(html, /Saylani AI Engineering/i);
  assert.doesNotMatch(html, /usaid-body-cutout\.png/i);
  assert.match(html, /href="\/blog"/i);
  assert.match(html, /href="\/hire-me"/i);
  assert.match(html, /href="\/ai-opportunity-assessment"/i);
  assert.match(html, /Ask about my work/i);
  assert.match(html, /USAID’S AI ASSISTANT/i);
  assert.match(html, /Open AI portfolio assistant/i);
  assert.match(html, /How engagements work/i);
  assert.match(html, /3 to 5 working days/i);
  assert.match(html, /2 to 4 weeks/i);
  assert.match(html, /6 to 10 weeks/i);
  assert.match(html, /These are planning ranges, not fixed promises/i);
  assert.doesNotMatch(html, /Clarity before complexity/i);
  assert.doesNotMatch(html, /Let’s find the first useful move/i);
  assert.doesNotMatch(html, /—/);
});

test("keeps the portrait on the homepage and the about page professionally focused", async () => {
  const about = await render("/about");
  assert.equal(about.response.status, 200);
  assert.doesNotMatch(about.html, /usaid-cartoon-hero-v2\.png/i);
  assert.doesNotMatch(about.html, /usaid-body-cutout\.png/i);
  assert.match(about.html, /I’m Usaid Ahmed/i);
  assert.match(about.html, /full intelligence-to-interface stack/i);
  assert.match(about.html, /The work is active, not archived/i);
});

test("animates project evidence and provides a dedicated call-booking route", async () => {
  const project = await render("/work/neuroglioma-ai");
  assert.equal(project.response.status, 200);
  assert.match(project.html, /0\.933 ROC-AUC/i);
  assert.match(project.html, /class="count-up-value"[^>]*>0\.933<\/span>/i);
  assert.match(project.html, /count-up-value/i);
  assert.match(project.html, /System architecture/i);
  assert.match(project.html, /Engineering decisions/i);
  assert.match(project.html, /Research system in development/i);

  const booking = await render("/book-a-call");
  assert.equal(booking.response.status, 200);
  assert.match(booking.html, /Thirty minutes to find/i);
  assert.match(booking.html, /Request the call/i);
  assert.match(booking.html, /Google Meet/i);
});

test("server-renders truthful metric values before count-up enhancement", async () => {
  const home = await render("/");
  assert.equal(home.response.status, 200);
  const metricHtml = home.html.replace(/<!--.*?-->/g, "");
  assert.match(metricHtml, /class="count-up-value"[^>]*>25\+<\/span>/i);
  assert.match(metricHtml, /class="count-up-value"[^>]*>6\+<\/span>/i);
  assert.match(metricHtml, /class="count-up-value"[^>]*>2<\/span>/i);
  assert.match(metricHtml, /class="count-up-value"[^>]*>1<\/span>/i);
});

test("provides recruiter proof, downloadable CV, and interactive lead qualification", async () => {
  const hire = await render("/hire-me");
  assert.equal(hire.response.status, 200);
  assert.match(hire.html, /Recruiter fast track/i);
  assert.match(hire.html, /Usaid-Ahmed-CV\.pdf/i);
  assert.match(hire.html, /One engineer across the intelligence-to-interface stack/i);
  assert.match(hire.html, /Choose your hiring lens/i);
  assert.match(hire.html, /AI Product Builder/i);

  const assessment = await render("/ai-opportunity-assessment");
  assert.equal(assessment.response.status, 200);
  assert.match(assessment.html, /Should this workflow/i);
  assert.match(assessment.html, /OPPORTUNITY SIGNAL/i);
  assert.match(assessment.html, /product-framing signal/i);
  assert.match(assessment.html, /Download report/i);
  assert.match(assessment.html, /Print \/ save PDF/i);
});

test("publishes an honest founder build log", async () => {
  const buildLog = await render("/build-log");
  assert.equal(buildLog.response.status, 200);
  assert.match(buildLog.html, /Building AgentHive/i);
  assert.match(buildLog.html, /Multi-tenant MVP architecture/i);
  assert.match(buildLog.html, /Controlled Sales Agent/i);
  assert.match(buildLog.html, /Nothing planned is presented as already shipped/i);
});

test("features Teachable Machine without removing the existing work case studies", async () => {
  const [home, work, teachable, gbm] = await Promise.all([
    render(), render("/work"), render("/work/teachable-machine-ai"), render("/work/neuroglioma-ai"),
  ]);
  for (const page of [home, work, teachable, gbm]) assert.equal(page.response.status, 200);
  const featured = home.html.match(/<div class="featured-work">[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.match(featured, /\/work\/agenthive[\s\S]*\/work\/neuroglioma-ai[\s\S]*\/work\/teachable-machine-ai/);
  assert.doesNotMatch(featured, /\/work\/smartface-ai/);
  assert.match(work.html, /\/work\/smartface-ai/);
  assert.match(work.html, /\/work\/aqi-forecasting/);
  assert.match(teachable.html, /github\.com\/usaidahmed01\/Teachable-Machine-Ai/);
  assert.match(teachable.html, /MobileNetV3-Small/);
  assert.match(gbm.html, /5-fold out-of-fold cross-validation/i);
  assert.match(gbm.html, /GBM-Tumor-Detection-System/);
  assert.match(gbm.html, /indeterminate/i);
});

test("aligns the internship dates, CV and portfolio assistant with the updated profile", async () => {
  const [about, hire, assistant] = await Promise.all([
    render("/about"), render("/hire-me"), askAssistant("What is Usaid's Teachable Machine project?"),
  ]);
  assert.match(about.html, /May to August 2026/);
  assert.doesNotMatch(about.html, /Today, as an AI Engineering Intern/i);
  assert.match(hire.html, /FIFA World Cup RAG chatbot/);
  assert.equal(assistant.json.links[0].href, "/work/teachable-machine-ai");
  const asset = await readFile(new URL("../dist/client/Usaid-Ahmed-CV.pdf", import.meta.url));
  const original = await readFile(new URL("../public/Usaid-Ahmed-CV.pdf", import.meta.url));
  assert.deepEqual(asset, original);
});

test("portfolio assistant returns grounded replies without exposing an API key", async () => {
  const { response, json } = await askAssistant("What is AgentHive?");
  assert.equal(response.status, 200);
  assert.equal(json.provider, "portfolio");
  assert.match(json.reply, /controlled sales-agent workflow/i);
  assert.equal(json.links[0].href, "/work/agenthive");
});

test("publishes the weekly blog index and article routes", async () => {
  const blog = await render("/blog");
  assert.equal(blog.response.status, 200);
  assert.match(blog.html, /Notes from inside the build/i);
  assert.match(blog.html, /href="\/feed\.xml"/i);
  assert.match(blog.html, /Search insights/i);
  assert.match(blog.html, />Topic</i);

  const article = await render("/blog/why-ai-products-fail-after-the-demo");
  assert.equal(article.response.status, 200);
  assert.match(article.html, /Why AI products fail after the impressive demo/i);
  assert.match(article.html, /BlogPosting/i);
});
