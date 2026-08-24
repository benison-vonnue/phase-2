# Risks

## Validation Risk
- URL Parameter are not validated, explicitly validated url params
- Query Params can be polluted, used HPP to create to remove query pollution problem
- Validated Body using Zod

## Header Risk
- used helmet to create secure headers

## Rate Limiting Risk
- used express rate limit to create a global rate limiter and protect from brute forcing 

## CORS Risk
- Used cors to control sites can request resource from our website

## Size Risk
- Added Size limits to request body size
