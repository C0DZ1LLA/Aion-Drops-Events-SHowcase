# Security Notes

AION Drops Events separates public browsing from protected publishing and administration.

## Safe public surface

- Approved public drops
- Public creator information
- Sanitized screenshots
- Product documentation
- Non-sensitive UI preview

## Protected surface

- Creator publishing actions
- Saved items
- Reporting actions
- Admin review tools
- Moderation decisions
- Database writes

## Never commit

```txt
.env
.env.local
DATABASE_URL
Firebase private keys
Firebase service account JSON
Stripe/OpenAI/API secrets
production admin emails
real user exports
database dumps
```

## Production principles

- Verify identity server-side before protected writes
- Validate incoming payloads before database access
- Keep credentials outside GitHub
- Use role checks for admin actions
- Hide unsafe or reported records from public browsing
- Keep audit trails for moderation-sensitive actions
