---
section: fixed
---
- Fixed missing `rel="noopener noreferrer"` attribute on external links in the factory's "Held issues" view. When a link opens in a new tab with `target="_blank"`, the `rel="noopener noreferrer"` attribute prevents the opened page from accessing `window.opener` and potentially navigating the original tab. This mitigates a potential XSS vector where a malicious external site could redirect users back to the CodeDen UI.