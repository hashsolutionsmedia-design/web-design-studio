# Connecting Hermes Agent to hsmea.net mail

Setup notes for pointing [Hermes Agent](https://hermes-agent.nousresearch.com)
at the two hsmea.net mailboxes.

| Mailbox | Role | Recommended path | Template |
|---|---|---|---|
| `hashim@hsmea.net` | Personal official — client replies | Hermes email **gateway** | `hermes.env.example` |
| `marketing@hsmea.net` | Company + outreach | **himalaya skill** (agent-operated) | `himalaya-config.toml.example` |
| `marketing@hsmea.net` | (alternative) inbox triage | Hermes email gateway | `marketing.env.example` |

Both are real, separate Zoho user mailboxes, so each needs its own seat and its
own app password.

## Read this before wiring up outreach

**Zoho's usage policy prohibits bulk and cold outreach over Zoho Mail's SMTP
servers.** Zoho Mail is scoped to one-to-one business communication; mass mail,
promotional mail, newsletters, and automated campaigns are excluded, and
enforcement is by account suspension.

The risk is not confined to the mailbox that breaks the rule. Suspension lands
on the org, and `hashim@hsmea.net` — the address used for client replies —
lives in the same org. An agent sending automated outreach from
`marketing@hsmea.net` over Zoho SMTP is putting the client-facing mailbox at
stake.

There is a second reason to keep these apart even if volume stays low. Cold
outreach generates spam complaints and bounces, and that reputation attaches to
the sending **domain**. Damage done by campaign mail from `marketing@hsmea.net`
degrades inbox placement for `hashim@hsmea.net` too, because both are
`hsmea.net`. Client mail landing in spam is a worse outcome than any campaign
is worth.

**The standard split:**

- Keep `hsmea.net` on Zoho for 1:1 mail — clients, replies, company
  correspondence. That is exactly what Zoho Mail is built for and what these
  templates configure.
- Send outreach through a purpose-built provider (Zoho Campaigns, ZeptoMail,
  Instantly, Smartlead) on a **separate domain** — `hsmea.co`, `gohsmea.com`,
  something adjacent — with its own SPF/DKIM/DMARC. Reputation damage stays
  contained there.
- Let `marketing@hsmea.net` *receive* replies and handle conversations that
  have already started. That part is fully within policy, and it's what the
  himalaya config sets up.

On volume: Zoho does not publish a firm per-plan sending number. Mail Lite is
commonly reported around 500 recipients/day, and bursts are throttled
independently of the daily cap. Treat any figure you find as approximate.

## The blocker: Zoho's free plan has no IMAP

hsmea.net is on Zoho Mail (MX: `mx.zoho.com`, `mx2`, `mx3`; SPF
`include:zoho.com`), `.com` datacenter.

The account is on Zoho's **Forever Free** plan, which excludes IMAP, POP, and
forwarding for accounts registered after Zoho's policy change. The mailbox was
created July 2025, so the grandfathering for older accounts does not apply.
Zoho's UI shows this as *"This feature is not available for your account!"* on
Settings → Mail Accounts → IMAP.

Hermes speaks IMAP/SMTP only, so **nothing connects until the plan is
upgraded**. Cheapest tier with IMAP/POP is **Mail Lite, $1/user/month billed
annually** (~$1.25 monthly). Two mailboxes = two seats: **$24/year**.

## Why there is no OAuth shortcut

Hermes authenticates the email channel with a password or app password in
`~/.hermes/.env`. It has no OAuth for generic IMAP providers — its only OAuth
integration is the Google Workspace skill, which does not extend to Zoho.

**Workaround to avoid the subscription:** Composio's
[Zoho Mail toolkit](https://composio.dev/toolkits/zoho_mail/framework/hermes-agent)
authenticates over OAuth2 and exposes ~15 actions to Hermes as an MCP server,
using the Zoho Mail API — which works on the free plan. Trade-offs: a third
party holds a token to the mailbox, and mail tools arrive through MCP rather
than the native channel. At $24/year for the direct route, paying Zoho is
simpler and keeps the credentials in-house.

## Gateway vs. himalaya — pick per mailbox

These are two different integrations and the distinction matters here:

- **Email gateway** (`EMAIL_*` in `~/.hermes/.env`): people email *the agent*.
  Incoming mail becomes a conversational turn — an instruction. Right for
  `hashim@`, where you want to drive the agent from your phone by emailing it.
- **himalaya skill** (`~/.config/himalaya/config.toml`): the agent *operates a
  mailbox* through CLI commands. Incoming mail is data it reads. Right for
  `marketing@`, where the inbox is full of mail from strangers that should
  never be treated as instructions.

Hermes' gateway binds one mailbox per instance (`EMAIL_ADDRESS` is singular),
so running the gateway on both mailboxes means two instances with separate
`~/.hermes/` directories. Using himalaya for `marketing@` avoids that entirely.

## Verified server settings

Both mailboxes, same domain and datacenter:

| Setting | Value |
|---|---|
| IMAP host | `imappro.zoho.com` |
| IMAP port | `993` (SSL) |
| SMTP host | `smtppro.zoho.com` |
| SMTP port | `587` (STARTTLS) |
| Username | full email address |

These are Zoho's custom-domain ("pro") hostnames; bare `imap.zoho.com` /
`smtp.zoho.com` are for personal `@zoho.com` accounts.

Use **587**, not 465. Hermes selects transport by port — SSL on 993, STARTTLS
on 587 — with no separate TLS toggle, so Zoho's 465/SSL endpoint has no
documented way to be requested.

Ignore the `smtpout.mail.zoho.com:25 / plain` value in Zoho's account API
response. It's an internal mailbox-mode record, not a client endpoint, and the
hostname does not resolve publicly.

## Passwords

**accounts.zoho.com → Security → App Passwords**, one per mailbox.

Zoho only *requires* an app password when 2FA or SAML is enabled, and 2FA is
currently off on `hashim@hsmea.net` — the login password would authenticate.
Use an app password anyway: revocable on its own, and it survives a password
change.

Consider turning 2FA on. `hashim@` is a super_admin account with a password
that authenticates against the org.

## Domain authentication (current state)

Checked against live DNS:

| Record | Status |
|---|---|
| SPF | `v=spf1 include:zoho.com include:_spf.reach.hostinger.com ~all` — valid, 2 includes |
| DKIM | present, selector `zmail._domainkey` — valid RSA key |
| DMARC | `v=DMARC1; p=none` — **monitoring only, no enforcement** |

SPF and DKIM are in good shape. DMARC at `p=none` means failures are neither
quarantined nor rejected, and with no `rua=` address you aren't collecting
reports either — so you'd have no visibility into someone spoofing the domain.

Worth tightening before any volume sending: add `rua=mailto:dmarc@hsmea.net`,
watch the reports for a few weeks, then move to `p=quarantine`. Do this on the
outreach domain from day one rather than retrofitting it.

## Locking down who can command the agent

`EMAIL_ALLOWED_USERS` is the security boundary for the gateway. Hermes treats
an incoming email as an instruction, so without an allow-list anyone who emails
the mailbox can direct the agent. Both env templates ship restricted to
`hashim@hsmea.net` with `EMAIL_ALLOW_ALL_USERS=false`.

Unknown senders are ignored silently by default, which is the correct behavior.
Do **not** set `platforms.email.unauthorized_dm_behavior: pair` on
`marketing@` — that emails a pairing code to every unrecognized sender, meaning
every prospect who replies to a campaign.

## Sources

- [Hermes Agent — Email channel](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/email)
- [Hermes Agent — himalaya skill](https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/email/email-himalaya)
- [Hermes Agent — Google Workspace skill](https://hermes-agent.nousresearch.com/docs/user-guide/skills/google-workspace)
- [Zoho Mail — IMAP access](https://www.zoho.com/mail/help/imap-access.html)
- [Zoho Mail — pricing](https://www.zoho.com/mail/zohomail-pricing.html)
- [Zoho Mail — rates, limits and policies](https://www.zoho.com/mail/help/adminconsole/rates-and-limits.html)
