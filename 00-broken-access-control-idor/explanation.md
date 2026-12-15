## How does the security vulnerability work?

The flag are suposed to be show only for wil, but it can be see by anyone. The backend lacks
access control checks:

- If user requesting URL are logged.
- If user logged are wil.

## Remediation

- Implement access control checks for each object that users try to access.
- Determine the currently authenticated user from session information
- Avoid using enumerable IDs in URL, like primary key from DBs, and use random strings (this can be another colunm in table)
- When looking up objects based on primary keys, use datasets that users have access to. For example, in Ruby on Rails:

```ruby
# vulnerable, searches all projects
@project = Project.find(params[:id])

# secure, searches projects related to the current user
@project = @current_user.projects.find(params[:id])
```

## Links

[CWE-639: Authorization Bypass Through User-Controlled Key](https://cwe.mitre.org/data/definitions/639.html)
<br>
[OWASP Insecure Direct Object Reference Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html)

