```
╭─╮ ╷ ╷ ╶┬╴ ╭─╮ ╭─╴ ╷ ╷   ╶┬╴ ╷ ╷   ╷   ╭─╮ ╷
├─┤ │ │  │  │ │ ├─  │ │    │  ├─┤   │   │ │ │
╵ ╵ ╰─╯  ╵  ╰─╯ ╵   ╵ ╰─╴  ╵  ╵ ╵ . ╰─╴ ╰─╯ ╰─╴
```

Forms to test the autofill of password managers.

**[autofilth.lol](https://autofilth.lol)**

| Page | Tests |
| --- | --- |
| `/form/[slug]` | Login, register, OTP, password change, identity and payment, in one or more steps, with or without iframes |
| `/shadow/[name]` | Shadow DOM cases: nested, closed, declarative and sibling roots |
| `/webauthn` | Passkey registration and authentication |

Each form has settings for the submit mode, the response status, the shadow DOM and the origin of its iframes.

## Development

Requires Node 26 and [Bun](https://bun.sh).

```sh
bun install
bun dev         # http://localhost:3000
bun dev:https   # with a self-signed certificate
```

To add a form, add its definition to [`lib/definitions.ts`](lib/definitions.ts).
