# InternationalCall.co Click-to-Call Browser Extension

A lightweight Manifest V3 browser extension for **Chrome, Edge, Brave, Arc, and Firefox** that lets you right-click any phone number on a webpage (including US/Canada `1-800` toll-free lines, UK `+44`, Australian `+61`, and international numbers) and call it directly in your browser on [InternationalCall.co](https://internationalcall.co).

Built as a simple pay-as-you-go browser replacement after Skype Credit retired in May 2025: no monthly subscription, no SIM swap, and prepaid credit that never expires.

## Features

- **Right-click any phone number or `tel:` link** on a bank, airline, tax office, or immigration page to open it straight in the browser dialer with live per-minute pricing.
- **Built-in overseas directory search** in the toolbar popup covering 1,734 verified overseas bank, tax, pension, consular, and airline numbers across 113 countries (powered by the open [CC BY 4.0 directory API](https://internationalcall.co/call/from-abroad)).
- **US and Canadian 1-800 support from abroad**: calls originate inside North America so domestic toll-free lines ring from any country.
- **Minimal permissions and zero tracking**: requests only `contextMenus` (no tab history access, no content-script injection, no analytics inside the extension).

## Install

1. Download the pre-packaged ZIP from [internationalcall.co/extension](https://internationalcall.co/extension) or clone this repository.
2. **Chrome / Edge / Brave / Arc**: open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select the repository folder.
3. **Firefox**: open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on**, and select `manifest.json`.

## Related open resources

- [Calling home from abroad directory (113 countries, CC BY 4.0)](https://internationalcall.co/call/from-abroad)
- [Call a US 1-800 number from abroad](https://internationalcall.co/call/toll-free-from-abroad)
- [Make regular phone calls with a data-only travel eSIM](https://internationalcall.co/call/make-calls-with-data-only-esim)
- [Remote MCP Server for AI assistants](https://github.com/founden-bot/internationalcall-mcp)
- [Public REST API & OpenAPI 3.1 docs](https://internationalcall.co/docs/api)

## License

MIT License (see `LICENSE`). Operated by O-mega Enterprise, Inc., United States.

## Free tools, guides & open data

- **Interactive Toll-Free Lookup From Abroad (1-800, 0800, 1300)**: [Hugging Face Space](https://huggingface.co/spaces/internationalcall/toll-free-abroad-lookup)
- **Live Agency Calling Hours Checker (IRS, USCIS, HMRC, DWP, CRA, ATO)**: [Hugging Face Space](https://huggingface.co/spaces/internationalcall/international-call-time-checker)
- **Data-Only Travel eSIM Call Calculator**: [Hugging Face Space](https://huggingface.co/spaces/internationalcall/data-only-esim-call-calculator) | [Guide](https://internationalcall.co/call/make-calls-with-data-only-esim)
- **Call a Landline Over Wi-Fi (no SIM card)**: [internationalcall.co/call/call-landline-over-wifi](https://internationalcall.co/call/call-landline-over-wifi)
- **Free Public REST API & OpenAPI 3.1 (no auth, CORS enabled)**: [internationalcall.co/docs/api](https://internationalcall.co/docs/api)
- **Embeddable Directory Widget for Publishers (CC BY 4.0)**: [internationalcall.co/embed](https://internationalcall.co/embed)
