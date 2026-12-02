# GulfPath Overseas

Multilingual static recruitment information and referral website at [gulfpathoverseas.online](https://gulfpathoverseas.online). English is the default. The site has no application form, candidate database or required backend.

## Build and deployment

- Edit translations in `source/base.json` and `source/copy.txt`. The latter uses the column order English, Nepali, Tamil, Sinhala, Hindi, Malayalam. Keep pipe delimiters between columns and semicolons between entries in list rows.
- Run `python3 source/build.py` from the repository root and commit the regenerated HTML and sitemap with the source. Preview using `sh source/package.sh` and `python3 -m http.server 8134 --directory public`.
- GitHub Actions packages the same files and publishes them to GitHub Pages from `main`. The existing Cloudflare workflow uses the same package when its credentials are configured. Keep `CNAME` and any existing `google*.html` files. If Google verification uses a new meta tag, add the real owner-provided tag to the shared head in `source/build.py`.
- Verify redirects for old `?lang=` links, the custom 404 and HTTP status, all language paths, `sitemap.xml`, and the promotional video after publishing.
- Roll back by reverting the upgrade commit, pushing the revert to `main` and checking the next Pages deployment.

## Verified content

- `source/settings.json` controls the contact number, privacy review date, contact hours and vacancies. Leave unknown or undocumented items unpublished.
- A vacancy has a `status` of `confirmed`, `pending`, `closed` or `information` and six `translations` entries. Each translation supplies `title`, `destination` and `category`. A confirmed record also requires public `employer` and `agency` names, `verified_on` (YYYY-MM-DD), and localized `eligibility`. Only mark a vacancy confirmed after checking current written details, authorization to advertise, and the agency's current licence.
- Under each confirmed vacancy's localized `terms`, publish verified `pay` (with currency and pay period), `accommodation`, `meals`, `transport`, `medical`, `hours`, `overtime`, `duration` and `leave`. Omitted terms display a contract verification message. Close expired posts promptly. Add JobPosting markup only after confirming Google's current eligibility requirements for dedicated vacancy pages.
- `hours` accepts per-language objects with `schedule` (including working days), `timezone`, `response` and `out_of_hours`. Seed with confirmed public information only.
- Before advertising, review agency authorization, local advertisement approvals and Meta's employment ad category. Verify the landing page and the creative together. The archived video retains older Gulf Cleaner Company branding and is contextualized on the site.
- Have native speakers review the translations, especially agency, privacy and contract language. Confirm enquiry retention, referral data-sharing procedures and the policy date with the owner or legal reviewer before changing the policy.
- In Google Search Console, select the verified `gulfpathoverseas.online` property, open Sitemaps, submit `sitemap.xml`, and inspect the canonical English page and representative language pages. Account access and indexing status must be confirmed in Search Console.

## Rapid Organic Growth 1.0

The build validates every canonical sitemap URL and improves localized Oman application-guide search titles and descriptions. Existing salary display is kept in source/salary-display.json so deployment does not revert the checked-in figures. These figures are informational and must be confirmed in the written contract.

First-week actions: submit sitemap in Search Console, inspect /en/jobs/ and /ta/jobs/, then review the other language pages; use approved agency channels to distribute links with utm_source and utm_medium. Measure impressions, clicks, qualified WhatsApp enquiries and placements separately. Optional GA4 event whatsapp_enquiry is emitted only if an authorized analytics tag is already installed; update privacy disclosures before enabling it. Do not send candidate information to analytics.

Google Jobs is blocked until real active agency-approved vacancies are supplied. A dedicated single-vacancy page must have genuine title, full description, posting date, employer, physical location, application route and expiry where applicable. Do not submit information pages to the Indexing API. See https://developers.google.com/search/docs/appearance/structured-data/job-posting and https://developers.google.com/search/apis/indexing-api/v3/prereqs. Owner authorization is needed for API and Search Console. No ranking or seven-day reach guarantee.
