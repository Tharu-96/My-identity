# Bipin Tharu · Kathmandu Studio

This is the editable source for version 19. It includes the English and Nepali portfolio, the original media used by the site, the finished English CV and the server code. Four videos use YouTube. Bidesh Ghar, Mulberry and Why Not Just Print Money? play from optimized copies in the media folder.
check out my digital identity:
https://digital-identity-amber-five.vercel.app/

## Run it in VS Code

1. Extract the ZIP and open the folder containing `package.json`.
2. Use Node.js 20 or newer. No package installation is needed.
3. Open the integrated terminal and run `node start.mjs`.
4. Open [the local portfolio](http://127.0.0.1:4173/). Press Ctrl+C to stop. Restart the command after editing files.

Use [the Nepali view](http://127.0.0.1:4173/?lang=ne) or jump to [Through My Lens](http://127.0.0.1:4173/#lens). The local preview deliberately keeps email delivery off. Internet access is needed for YouTube and external links.

## Try the project models

Open [Projects](http://127.0.0.1:4173/#projects). Drag a model to turn it or tap it to run its action. You can also focus the model with Tab, use the left and right arrows to rotate, press Home to reset the angle and use Enter or Space to trigger the action. Each case study has its own button. The last card links directly to the repository list.

## Edit the portfolio

| File or folder | What it controls |
| --- | --- |
| `public/index.html` | Section order, story, timeline, video credits, links and four personal blog posts |
| `public/language.js` | English to Nepali text mapping. Update its English keys when editing the page. |
| `public/app.js` | Navigation, dialogs, interests, blog reader and contact form |
| `public/light.js`, `valley.js`, `motion.js` | Kathmandu time, light, rain, sound, birds and football |
| `public/studio3d.js` | Shared WebGL renderer with a software fallback |
| `public/miniatures.js`, `miniatures.css` | Project models, action labels, controls and card styling |
| `public/showcase.js`, `showcase.css` | 3D models for Passions and Hobbies, rotation and scene controls |
| `public/places.js`, `places.css` | Valley landmarks, evening walk and rain scenes |
| `public/lens.js` | YouTube player, video selection and rain sound while watching |
| `public/work.js` and `tasks.js` | Project case studies, library tour and task demo |
| `public/*.css` | Styling, layout, typography and motion |
| `public/` | All browser assets, including local fonts, images, audio and the PDF |
| `src/worker.js` | Request handling and the server-side email endpoint |
| `cv/build.py` | Editable CV with bundled fonts. Optional for website development. |

To update the PDF, edit `cv/build.py`. With Python 3 and ReportLab installed, run `python cv/build.py` from the project root. This replaces `public/Bipin-Tharu-CV.pdf`. Check the one-page layout before publishing.

## Build and check

Run `node test.mjs` to rebuild, compare the public files and check the links to local assets. Run `node build.mjs` for a build alone. Both create `dist/worker.mjs`, the complete Worker module. Each build replaces that generated file. Keep the browser assets directly inside `public`.

## Publish on Vercel

1. In this folder, run `npx vercel login` and sign in.
2. Run `npx vercel --prod` and accept the suggested settings. `vercel.json` supplies the build command, output folder and security headers.
3. In the Vercel project, add `CONTACT_TO` under Environment Variables with your email address, then run `npx vercel --prod` again.
4. Send a test message from the site and confirm the activation email from FormSubmit.

The build replaces the old portfolio address in the page with the production domain. It needs access to System Environment Variables, which can be checked on the same settings page. The portfolio link inside the CV is set in `cv/build.py` and needs updating by hand.

## Hosting elsewhere

The original site remains private. For a new domain, replace the current portfolio origin in `public/index.html`, `src/worker.js` and `cv/build.py`. Rebuild the CV and the site. Deploy the generated module to a compatible Worker host and serve dist/client as static assets with the ASSETS binding. The three videos must be available under /media/. A static host can serve the contents of `public` at its root alongside media/, but will need its own server implementation for `POST /api/contact`.

Set `CONTACT_TO` as a private server environment value on the host if you want FormSubmit delivery. Keep personal email and credentials out of the browser files and source control. FormSubmit may require confirmation. No active credentials, recipient value or hosting access are included. The portfolio's own access settings do not transfer to another host.

## Security

`src/worker.js` sends the security headers, including a Content Security Policy. The policy blocks inline scripts and every outside source except the YouTube player. If you add another embed, font, image host or API, add its origin to `policy` in that file.

The contact endpoint only accepts requests from the portfolio itself, limits the request size and allows one message per visitor every 30 seconds. That cooldown is kept in memory for each Worker instance, so add a rate limiting rule at the host before turning on `CONTACT_TO`. A static host does not run the Worker, so set the same headers there yourself.
