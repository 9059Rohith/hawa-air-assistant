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

HAWA now defines each community pollution source, its action and both translations together. Switching languages preserves the selected source and checklist item. Online and local chat share urgent-question handling, guidance lookup and citation formatting. The API handles the event stream separately from the service that builds an answer. The impact calculator defines the current and selected household scenarios once, and travel savings have a separate calculation. Action-ranking priorities are explicit. Across 8,192 before-and-after comparisons, action order and numerical results matched the previous release exactly. Regression tests also compare complete English and Hindi replies through the real chat stream decoder.

## Generative AI services used

HAWA uses OpenAI on the server for two tasks: explaining selected household actions and answering follow-up questions in English or Hindi. The model receives bounded context from the household profile, air reading, selected actions and curated guidance. It can explain an action, while deterministic TypeScript calculates the air index, exposure scenarios and travel CO2 estimates. The server validates model output against the selected action IDs before displaying it. When the provider is unavailable or output fails validation, HAWA gives a labelled rules-based response. Urgent phrases use a predefined response. Open-Meteo supplies modelled air data. Manual readings and household examples retain their own source labels.
