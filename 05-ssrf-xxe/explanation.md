## How does the security vulnerability work?

### XXE - XML eXternal Entity

In agenda, we upload an XML for populate events.
The XML parser for agenda fetch attacker-provided URL for load external XML entity.

In the URL for load external entity, we use `http://127.0.0.1:4942/internal/config` and get 
the FLAG.

### SSRF - Server Side Request Forgery

Similar to XXE, but request are not initalizaded by XML parser, but by backend. 
Backend receive some malicious payload with URL, fech the URL, and return response to client.

## Remediation

### XXE

Configure XML parser to disable external entity expansion.

### SSRF

Use allowlist of IPs, hostnames or domains the appliation are expected to talk.

Allowlists could be in the application code.

Assume all input is malicious, you can also use allowlist for validate request payloads.

## Links

[CWE-918: Server-Side Request Forgery](https://cwe.mitre.org/data/definitions/918.html)
<br>
[CWE-184: Incomplete List of Disallowed Inputs](https://cwe.mitre.org/data/definitions/184.html)
<br>
[CWE-611: Improper Restriction of XML External Entity Reference](https://cwe.mitre.org/data/definitions/611.html)
<br>
[Server-Side Request Forgery Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)
[What is server-side request forgery (SSRF)?](https://www.acunetix.com/blog/articles/server-side-request-forgery-vulnerability/)