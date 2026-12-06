# Measurement: GA4 and Google Ads

Tags load from `js/main.js` (minified copy `js/main.min.js`). They are skipped on `localhost`.

| What | ID |
|---|---|
| GA4 measurement ID | `G-GP3Q0N8Q9M` (property flowersnballoons.com, stream 4076501310) |
| Google Ads | `AW-809001025`, conversion label `wt0zCIuQk5YBEMHA4YED` ("Leads") |

## Events

Every lead event goes through `window.fnbTrack(name, params)`. It always adds these parameters:

| Parameter | Values |
|---|---|
| `page_path` | e.g. `/lp-birthday` |
| `page_type` | `home`, `occasion`, `area`, `other` |
| `occasion` | `birthday`, `wedding`, `engagement`, `haldi`, `baby shower`, `baby welcome`, `naming ceremony`, `housewarming`, `corporate`, `community`, `area: hebbal` (area pages), `general` (other pages) |
| `event_category` / `event_label` | `lead` / page path (kept so older reports keep working) |

| Event | When | Extra parameters |
|---|---|---|
| `phone_call_click` | Any `tel:` link is tapped | `link_location` |
| `whatsapp_click` | Any `wa.me` link is tapped | `link_location` |
| `form_submit` | The form service confirmed the enquiry (just before the thank-you page) | `form_event_type` (the Event Type the visitor chose), `form_name` |
| `form_submit_failed` | The enquiry did not go through; the visitor sees the Call / WhatsApp fallback | `form_event_type`, `form_name`, `error_type` (`network`, `timeout`, `rejected`), `error_message` |
| `gallery_open` | A gallery photo is opened (added with the gallery lightbox) | `image`, `gallery` |

`link_location` values: `sticky_bar`, `float_button`, `header`, `mobile_menu`, `hero`, `contact_section`, `form_failure`, `exit_popup`, `footer`, `page_body`.

Clicks are caught by one listener on the document, so links added after load (sticky bar, the failure panel, the exit popup) are counted too.

The Google Ads conversion fires on `thank-you.html` page load. That page is only reached after a confirmed submit. This is unchanged.

## One-time setup in GA4 (owner)

1. **Custom dimensions** (Admin > Custom definitions > Create, scope Event): `page_type`, `occasion`, `link_location`, `form_event_type`, `error_type`. Without them the parameters are collected but do not show in standard reports.
2. **Key events** (Admin > Events): mark `form_submit`, `phone_call_click` and `whatsapp_click` as key events. Do not mark `form_submit_failed`.
3. Optional: import `phone_call_click` and `whatsapp_click` into Google Ads as secondary conversions.

## How to check it works

1. Use GA4 **Admin > DebugView** with the Google Analytics Debugger browser extension on.
2. Tap Call, WhatsApp and submit a test enquiry. Each event should appear within a few seconds with the parameters above.
3. GA4 **Reports > Realtime** also shows events within about a minute.

## Weekly numbers worth watching

- Leads by channel: `form_submit` + `phone_call_click` + `whatsapp_click`, split by `occasion`.
- Which buttons work: `whatsapp_click` and `phone_call_click` by `link_location`.
- Lost leads: any `form_submit_failed` at all. Check `error_type`; `rejected` means the Web3Forms key or account needs attention.
