const files = [
  { path: "src/client/session.cpp", type: "C++ · QLI client", state: "Ready", symbol: "Session::close" },
  { path: "src/client/client.hpp", type: "C++ · Header", state: "Ready", symbol: "Client::connect" },
  { path: "python/qli/config.py", type: "Python · Config", state: "Ready", symbol: "load_config" },
  { path: "tools/build.py", type: "Python · Tooling", state: "Review", symbol: "build_reference" }
];

const proposalViews = {
  proposal: `
    <div class="symbol-heading"><strong>Session::close</strong><span class="symbol-kind">method</span></div>
    <div class="code-block">
      <span class="line-number">41</span><span class="doc-marker">///</span> <span class="doc-addition">Closes the active QLI session and releases its transport.</span><br>
      <span class="line-number">42</span><span class="doc-marker">///</span> <span class="doc-addition">@note Safe to call after a failed connection attempt.</span><br>
      <span class="line-number">43</span><span class="doc-marker">///</span> <span class="doc-addition">@error SessionError when the transport cannot flush.</span><br>
      <span class="line-number">44</span>void Session::close() {<br>
      <span class="line-number">45</span>  transport_.flush();<br>
      <span class="line-number">46</span>  transport_.reset();<br>
      <span class="line-number">47</span>}
    </div>
    <div class="detail-grid">
      <div class="detail-block"><h3>Proposed metadata</h3><ul><li>Purpose: closes the active session</li><li>Errors: transport flush failure</li><li>Return: void</li></ul></div>
      <div class="detail-block"><h3>Source evidence</h3><ul><li>Implementation lines 44-46</li><li>SessionError declaration</li><li>close() call in error recovery</li></ul></div>
    </div>
    <div class="comment-box"><strong>Existing comment context</strong><br>No existing comment at this symbol. A nearby class comment is preserved unchanged and linked in the ledger.</div>
  `,
  comments: `
    <div class="symbol-heading"><strong>Preservation ledger</strong><span class="symbol-kind">2 existing comments</span></div>
    <div class="detail-grid">
      <div class="detail-block"><h3>src/client/session.cpp:18</h3><p>"Owns a live transport for the current session."</p><div class="comment-box">Disposition: preserved. Matches constructor and member ownership.</div></div>
      <div class="detail-block"><h3>src/client/session.cpp:33</h3><p>"Reconnects immediately when the socket closes."</p><div class="comment-box">Disposition: correction candidate. The code queues reconnect work instead of running it immediately.</div></div>
    </div>
    <div class="detail-block" style="margin-top: 16px"><h3>Correction quarantine</h3><p>The second comment is not included in additive output. It will remain unchanged unless a separate correction is accepted.</p></div>
  `,
  rendered: `
    <div class="symbol-heading"><strong>Rendered docs and sidebar impact</strong><span class="symbol-kind">static site</span></div>
    <div class="render-preview">
      <div class="render-sidebar"><strong>QLI reference</strong><span>Overview</span><span class="active">Client API</span><span>Configuration</span></div>
      <div class="render-body"><h3>Session::close</h3><p>Closes the active QLI session and releases its transport.</p><code>Session.close() -> void</code></div>
    </div>
  `
};

let selectedFile = 0;
let selectedScope = "file";
let proposalVersion = 3;

const fileList = document.querySelector("#file-list");
const proposalTitle = document.querySelector("#proposal-title");
const proposalContent = document.querySelector("#proposal-content");
const proposalVersionLabel = document.querySelector("#proposal-version");

function renderFiles() {
  const filter = document.querySelector("#file-filter").value.toLowerCase();
  fileList.innerHTML = files
    .map((file, index) => ({ file, index }))
    .filter(({ file }) => file.path.toLowerCase().includes(filter))
    .map(({ file, index }) => `
      <button class="file-item ${index === selectedFile ? "selected" : ""}" data-file="${index}" type="button">
        <span class="status-dot"></span>
        <span class="file-copy"><span class="file-path">${file.path}</span><span class="file-type">${file.type}</span></span>
        <span class="file-state">${file.state}</span>
      </button>
    `).join("");
  fileList.querySelectorAll("[data-file]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedFile = Number(button.dataset.file);
      proposalTitle.textContent = files[selectedFile].path;
      renderFiles();
    });
  });
}

function setProposalView(view) {
  document.querySelectorAll(".tab").forEach((tab) => {
    const active = tab.dataset.tab === view;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  proposalContent.innerHTML = proposalViews[view];
}

document.querySelector("#source-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const repo = document.querySelector("#repo-url").value.trim();
  const ref = document.querySelector("#repo-ref").value.trim();
  const safety = document.querySelector("#safety-line");
  if (!repo.startsWith("https://github.com/") || !ref) {
    safety.innerHTML = '<span class="warning-icon" aria-hidden="true">!</span> Enter a GitHub repository URL and a branch or ref before freezing the source.';
    safety.style.color = "var(--amber)";
    return;
  }
  safety.innerHTML = '<span class="check-icon" aria-hidden="true">+</span> Source frozen at 7e8c1b2. Inventory complete; representative proposals are ready.';
  safety.style.color = "var(--muted)";
  document.querySelectorAll(".step").forEach((step, index) => step.classList.toggle("done", index < 2));
  document.querySelector('[data-step="preview"]').classList.add("active");
});

document.querySelector("#file-filter").addEventListener("input", renderFiles);
document.querySelector("#refresh-inventory").addEventListener("click", (event) => {
  const button = event.currentTarget;
  button.textContent = "✓";
  setTimeout(() => { button.textContent = "↻"; }, 700);
});

document.querySelectorAll(".tab").forEach((tab) => tab.addEventListener("click", () => setProposalView(tab.dataset.tab)));

document.querySelector("#chat-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#chat-input");
  const value = input.value.trim();
  if (!value) return;
  const log = document.querySelector("#chat-log");
  log.insertAdjacentHTML("beforeend", `<div class="chat-message user">${value.replace(/[<>&]/g, (char) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[char]))}</div>`);
  log.insertAdjacentHTML("beforeend", '<div class="chat-message agent">I checked the frozen source snapshot and the truth ledger. This refinement can be saved without changing the source or widening the preview scope.</div>');
  input.value = "";
  proposalVersion += 1;
  proposalVersionLabel.textContent = `v${proposalVersion}`;
});

document.querySelectorAll(".scope-option").forEach((option) => option.addEventListener("click", () => {
  selectedScope = option.dataset.scope;
  document.querySelectorAll(".scope-option").forEach((item) => item.classList.toggle("active", item === option));
  const labels = { file: "one file", type: "one file type", repo: "the full repository" };
  document.querySelector("#approve-button").textContent = `Approve ${labels[selectedScope]} for staging`;
}));

document.querySelector("#approve-button").addEventListener("click", (event) => {
  event.currentTarget.classList.add("approved");
  event.currentTarget.textContent = "Staging authorized";
  document.querySelector("#approval-note").textContent = "Authorization recorded for the frozen snapshot. Output acceptance and destination write remain separate gates.";
  document.querySelector('[data-step="approve"]').classList.add("done");
  document.querySelector('[data-step="approve"]').classList.add("active");
});

document.querySelector("#open-evidence").addEventListener("click", () => {
  document.querySelector("#proposal-content").innerHTML = `
    <div class="symbol-heading"><strong>Truth evidence ledger</strong><span class="symbol-kind">AUDIT-017</span></div>
    <div class="detail-grid">
      <div class="detail-block"><h3>Checked sources</h3><ul><li>Signature and implementation</li><li>SessionError declaration</li><li>Error recovery call site</li><li>Existing comments and docs</li></ul></div>
      <div class="detail-block"><h3>Disposition</h3><p class="success-text">Accepted additive documentation</p><p style="margin-top: 8px">One nearby false comment is quarantined and excluded from this proposal.</p></div>
    </div>
    <div class="comment-box"><strong>Preservation ledger</strong><br>2 existing comments retained; 1 correction candidate recorded separately; source snapshot 7e8c1b2 remains unchanged.</div>
  `;
});

renderFiles();
setProposalView("proposal");
