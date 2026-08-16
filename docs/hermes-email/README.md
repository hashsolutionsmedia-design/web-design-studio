# Connecting Hermes Agent to hsmea.net mail

Setup notes for pointing [Hermes Agent](https://hermes-agent.nousresearch.com)
at the two hsmea.net mailboxes. Templates in this directory:

| File | Mailbox |
|---|---|
| `hermes.env.example` | `hashim@hsmea.net` (personal) |
| `marketing.env.example` | `marketing@hsmea.net` (company) |

Copy the relevant one to `~/.hermes/.env`, fill in `EMAIL_PASSWORD`, and leave
the real file out of git. Alternatively `hermes gateway setup` runs an
interactive wizard that writes the same file.

## The blocker: Zoho's free plan has no IMAP

hsmea.net is hosted on Zoho Mail (confirmed via MX: `mx.zoho.com`,
`mx2`, `mx3`; SPF `include:zoho.com`), on the `.com` datacenter.

The account is on Zoho's **Forever Free** plan, which does not include
IMAP, POP, or forwarding for accounts registered after Zoho's policy change.
The mailbox was created in July 2025, so the grandfathering for older accounts
does not apply. In Zoho's UI this shows as *"This feature is not available for
your account!"* on Settings → Mail Accounts → IMAP.

Hermes' email gateway speaks IMAP and SMTP only, so **it cannot connect until
the plan is upgraded**. The cheapest tier that unlocks IMAP/POP is
**Mail Lite — $1/user/month billed annually** (~$1.25 monthly). Premium ($4)
is only needed for ActiveSync or larger storage.

Note that this is priced per user. If `marketing@` turns out to be a second
real mailbox rather than a group, it is a second seat.

## Why there is no OAuth shortcut

Hermes authenticates the email channel with a password or app password stored
in `~/.hermes/.env`. It has no OAuth support for generic IMAP providers — its
only OAuth integration is the Google Workspace skill, which is Google-specific
and does not extend to Zoho.

So the OAuth API access that Zoho grants on the free plan (the mechanism behind
Zoho's own MCP connector) is not something Hermes can consume directly.

**Workaround if you want to avoid the subscription:** Composio publishes a
[Zoho Mail toolkit](https://composio.dev/toolkits/zoho_mail/framework/hermes-agent)
that authenticates over OAuth2 and exposes ~15 actions (send, reply, search,
drafts, folders) to Hermes as an MCP server rather than through the IMAP
gateway. This uses the Zoho Mail API, which works on the free plan. Trade-offs:
it adds a third-party service that holds a token to the mailbox, the agent's
mail tools come through MCP instead of the native email channel, and Composio's
free tier limits are worth checking before committing. For a $12/year
alternative, paying Zoho is the simpler and more private option.

## Verified server settings

Both mailboxes, same domain and datacenter:

| Setting | Value |
|---|---|
| IMAP host | `imappro.zoho.com` |
| IMAP port | `993` (SSL) |
| SMTP host | `smtppro.zoho.com` |
| SMTP port | `587` (STARTTLS) |
| Username | full email address |

These are Zoho's custom-domain ("pro") hostnames. The bare `imap.zoho.com` /
`smtp.zoho.com` are for personal `@zoho.com` accounts.

Use **587**, not 465. Hermes selects transport by port — SSL on 993, STARTTLS
on 587 — and exposes no separate TLS toggle, so Zoho's 465/SSL endpoint has no
documented way to be requested.

Ignore the `smtpout.mail.zoho.com:25 / plain` value visible in Zoho's account
API response. That is an internal mailbox-mode record, not a client endpoint,
and the hostname does not resolve publicly.

## Passwords

Generate at **accounts.zoho.com → Security → App Passwords**, one per mailbox.

Zoho only *requires* an app password when 2FA or SAML sign-in is enabled, and
2FA is currently off on `hashim@hsmea.net` — the normal login password would
authenticate. Use an app password regardless: it is revocable independently and
does not break when the account password changes.

## Before you start: is marketing@ a real mailbox?

The Zoho Mail Accounts panel under the `hashim@` login lists exactly one
account. `marketing@hsmea.net` is not among them, so it is most likely a
**Group** (check the Groups entry in the Zoho Mail settings sidebar) or an
alias.

- **If it is a group or alias:** it will never have its own IMAP login, even on
  a paid plan. Point Hermes at `hashim@` and have it read the folder the group
  delivers into, or use Zoho's Shared Mailbox feature. To *send* as
  `marketing@`, add it as an allowed From-address on the sending account.
- **If it is a real user mailbox:** it needs its own seat, its own app password,
  and its own Hermes instance.

Confirm in Admin Console → Users before buying seats.

## Locking down who can command the agent

`EMAIL_ALLOWED_USERS` is the security boundary for this integration. Hermes
treats an incoming email as a conversational turn — an instruction. With
`EMAIL_ALLOW_ALL_USERS=true`, or with no allow-list set, anyone who emails the
mailbox can direct the agent.

This matters most on `marketing@`, which is a public-facing address receiving
mail from strangers. Both templates ship with the allow-list restricted to
`hashim@hsmea.net` and `EMAIL_ALLOW_ALL_USERS=false`. Widen deliberately, not
by default.

## Sources

- [Hermes Agent — Email channel](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/email)
- [Hermes Agent — Google Workspace skill](https://hermes-agent.nousresearch.com/docs/user-guide/skills/google-workspace)
- [Zoho Mail — IMAP access](https://www.zoho.com/mail/help/imap-access.html)
- [Zoho Mail — pricing](https://www.zoho.com/mail/zohomail-pricing.html)
