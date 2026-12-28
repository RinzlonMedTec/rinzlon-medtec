# Rinzlon MedTech — deployable MVP starter

Includes a responsive white-and-green website and a Netlify serverless endpoint for Rinzlon AI. The AI key is held server-side, never in browser code.

## Deployment
1. Create a GitHub account: https://github.com/
2. Create a repository called `rinzlon-medtech` and upload the contents of this folder (keep `index.html`, `netlify.toml`, `package.json`, and `netlify/` at repository root).
3. Create a Netlify account: https://app.netlify.com/
4. Choose **Add new site → Import an existing project**, connect GitHub, and select the repository. `netlify.toml` configures the publish and function folders.
5. Create an OpenAI API key at https://platform.openai.com/api-keys
6. In Netlify Site configuration → Environment variables, add `OPENAI_API_KEY` (secret) and optionally `OPENAI_MODEL` (model enabled for your API account; default is `gpt-6.3-astra`).
7. Redeploy and test. Never paste the API key into website code, GitHub, or a chat.

## Important limitations before public launch
This is an MVP starter, not a clinically validated medical service. It has no accounts, database, booking, verified provider directory, robust rate limiting or emergency dispatch. It limits question and answer length but still needs abuse protection and clinical safety testing.
Do not collect personal or sensitive health information in this first version. Questions are processed by the hosting provider and AI provider; review their data policies and complete a Nigeria Data Protection Act compliance review before collecting personal data. Obtain review from registered Nigerian doctors and pharmacists; publish proper privacy notice, terms, clinical safety policy, complaints process and real contact details. Verify the Rinzlon name, domain and trademark before public branding.
