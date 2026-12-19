## How does the security vulnerability work?

Reflected XSS occurs when an application includes untrusted user input in an HTTP response without proper sanitization or output encoding. This can cause malicious JavaScript to execute in a user's browser when they access a specially crafted URL.

## Remediation

Apply context-aware output encoding, validate user input, and use secure templating engines with automatic escaping. Implement a Content Security Policy (CSP) as an additional layer of protection.

## Links

- [CWE-79](https://cwe.mitre.org/data/definitions/79.html)
