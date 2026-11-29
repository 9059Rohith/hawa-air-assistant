# HAWA submission fields

Use the existing Challenge 6 entry. This release does not create another application or consume an assessment attempt.

## Project name

HAWA — Urban Air Quality Assistant

## Description

HAWA helps families and communities navigate urban smog with practical daily plans in English and Hindi. It combines sourced Open-Meteo air data or clearly labelled manual readings with household, home, cooking and commute preferences. Server-side AI personalizes explanations and grounded follow-up answers; tested rules calculate impact scenarios and keep planning usable during service failures. Users can compare selected actions, inspect assumptions, print or export a consistent plan, and share curated steps without household data. Indoor-air tools and a seven-day community kit support local action. General guidance, not medical advice or a measurement of personal exposure.

## Links

- Application: https://hawa-air-assistant.vabjashwanthreddy.chatgpt.site
- Source: https://github.com/9059Rohith/hawa-air-assistant
- Captioned demonstration: https://drive.google.com/file/d/1rtsSNE5ervJveCU9nqPGF8UceikRsiU0/view
- Methodology: https://hawa-air-assistant.vabjashwanthreddy.chatgpt.site/about
- Event sign-in: https://vision.hack2skill.com/event/pwvirtual1/registration

## Challenge 6 form

Use the [existing submission page](https://hack2skill.com/event/pwvirtual1/dashboard/submissions/6afaaed39be15aea670e2bed). The form includes a required LinkedIn field. Its existing value is managed by the entrant. The dashboard showed 2 of 3 attempts used and 97/100 on 28 November 2026.

## Changes in the deployed version

HAWA now uses one definition for the 14 numeric ranges and 11 choice lists shared by the household form and API. Each of the 60 bilingual guidance entries defines its own selection rules and source overrides. Shared community links and chat use the same action-ID index. The forecast calculator finds the best consecutive daytime window in one pass and retains the first window on ties. Comparisons against the previous release matched for all 350 catalog and profile checks, 10,001 air concentrations, 2,048 forecasts and 8,192 household action selections. The public app, repository and demo use the existing links.

## Generative AI services used

HAWA uses OpenAI on the server for two tasks: explaining selected household actions and answering follow-up questions in English or Hindi. The model receives bounded context from the household profile, air reading, selected actions and curated guidance. It can explain an action, while deterministic TypeScript calculates the air index, exposure scenarios and travel CO2 estimates. The server validates model output against the selected action IDs before displaying it. When the provider is unavailable or output fails validation, HAWA gives a labelled rules-based response. Urgent phrases use a predefined response. Open-Meteo supplies modelled air data. Manual readings and household examples retain their own source labels.
