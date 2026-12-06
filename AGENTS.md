<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Daily notifications use native Web Push and a messaging-only worker, never app-shell caching, to preserve the existing PWA behavior.
- Visual touch feedback uses shared CSS tokens and independent scale with a release transition; intensify backdrop sampling only on existing glass controls to preserve resting styles and other transforms.
- Navigation dots consume the swipe's actual progress samples and duration rather than a fixed delay, so drag, completion and cancellation remain synchronized without changing their positions.
- Back navigation uses TanStack history with one parent entry seeded before browser router creation for direct secondary visits; native back and the shared button use the same feedback, with an edge-touch fallback only on installed iOS to avoid duplicating browser gestures.
- Native toolbar tint hints are scoped to iPhone Safari: sample the existing sky-bottom token for theme-color and paint only the document canvas behind the original sky, so Chrome and screen geometry remain unchanged.
- Global touch policy uses CSS pan-x/pan-y plus root Safari gesture guards without changing viewport metadata; editable fields retain selection and clipboard menus to preserve text entry.
- Tris is a separate secondary route with local React game state and a pure tested rules module; bot difficulty selects random, immediate-tactics/mixed, or optimal minimax moves with injectable randomness for deterministic tests, without new dependencies or changes to other games.
- Main-screen swipes share the bottom-navigation destination list and move only the stable Outlet surface; adjacent inert previews reuse existing screen markup with a preview context that disables photo writes and notification effects, so speculative rendering cannot mutate device state.
- Notification UI stores canonical translation keys and scopes theme styling to its own wrapper; navigation depth remains pointer-transparent with unchanged control geometry. On Home only, its stacking sits between the sky and screen content so the taller backdrop cannot blur scrolling content; other routes retain the navigation stacking context.
- Push device ownership uses its own encrypted HttpOnly session cookie and service-only tables, independent of the existing PIN versions, because both versions must work without new account login.
- VAPID keys are derived from a Cloud-generated server-only seed using SHA-256 and P-256; only the public key may be returned to the browser.
- A managed callback runs at 14:00 and 15:00 UTC and sends only when the reminder timezone (push-rules) reads 16:00, so DST needs no schedule change; each day is atomically claimed, with one immediate retry on transient errors because the worker dedupes per day.
- Push sends run on workerd: fetch must use redirect "manual" ("error" throws there), and `{"kind":"test"}` on the cron route is the authenticated immediate diagnostic send.
