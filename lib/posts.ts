export interface Post {
  slug: string
  title: string
  description: string
  /** YYYY-MM-DD */
  date: string
  /** Path under /public, e.g. /blog/my-post.jpg */
  cover?: string
  /** Blank line between blocks. Supports ## , ### , - lists, 1. lists, > quote, **bold**, [text](url) */
  body: string
}

// Newest first.
export const POSTS: Post[] = [
  {
    slug: "check-website-speed-core-web-vitals",
    title: "Your Website Feels Fast. These 3 Numbers Say If It Is.",
    description: "Check your website's real speed with three Core Web Vitals numbers: LCP, INP and CLS. A 5-minute test and how to read the results.",
    date: "2026-12-10",
    body: `When I say a website is fast, I usually mean it opens quickly on my phone. That's a fair start, but it isn't how Google measures it.

Google looks at three numbers called Core Web Vitals. They come from real visits, so a quick test on your own good wifi can hide a problem your visitors feel.

## The three numbers

Each one covers a different part of the visit. [web.dev's guide to Core Web Vitals](https://web.dev/articles/vitals) lists these targets for a good score:

- **LCP:** how long the main content takes to show up. The target is 2.5 seconds or less.
- **INP:** how fast the page reacts when someone taps or clicks. The target is 200 milliseconds or less.
- **CLS:** how much the layout jumps around while the page loads. The target is 0.1 or less.

You've felt CLS before. You go to tap a button, something loads above it, and the page shoves it out of reach.

INP is the newer one. It became a stable Core Web Vital in 2024 and took over from an older metric called First Input Delay.

## It's measured on real visitors

The targets apply at the 75th percentile of page loads, split across mobile and desktop. In plain words, about three out of four visits need to hit the target. A page only passes when all three numbers do.

That's why "it's fast for me" proves very little. You know where to click, and your device and connection are probably better than the average visitor's.

## Check yours in 5 minutes

1. Open [PageSpeed Insights](https://pagespeed.web.dev) and paste in your homepage address.
2. Look at the real-user section first. It's powered by the Chrome User Experience Report, and it's the closest thing to what your visitors get.
3. Check mobile and desktop separately.
4. Scroll down to the lab results. They come from Lighthouse running in a simulated setup, which is [useful for debugging](https://developers.google.com/speed/docs/insights/v5/about) but isn't real visitor data.
5. Repeat for a page that brings in customers, like a service page.

If you have Google Search Console, open its Core Web Vitals report too. It groups pages with a similar experience and labels each group Poor, Need improvement or Good. A group takes the status of its worst metric, so one bad number is enough to pull it down.

## What if there's no data?

You might see an empty real-user section. [Google's docs](https://developers.google.com/speed/docs/insights/v5/about) say that happens when a page is new or has too few samples from real users. PageSpeed Insights then falls back to the whole site, and if that's short too, it shows nothing.

Then the lab results are all you have to work with. They still show what to fix, but Lighthouse can't measure INP, so you'd be missing one of the three numbers.

## What I'd do with the results

I'd start with the number that's marked worst. Fix one thing, test again, and note the result before touching anything else. That way you know which change actually helped.

I'd also write down the three numbers for each page you test, with the date. A month later you can see if things got better or slipped after an update.

## The honest limit

I can't tell you that passing will lift your Google ranking. The pages I read explain how the numbers are measured and how to read them, not how much they matter for search. What I can say is that a page that reacts slowly or jumps around is annoying for visitors, whatever Google does with the score.

## My verdict

A website that feels fast to you can still fail for real visitors. Checking takes a few minutes, and the report tells you where to look first.

When did you last test your site on a phone with a normal connection? If you'd like a second pair of eyes on yours, take a look at my [web development services](/frontend).`,
  },
  {
    slug: "find-my-business-on-chatgpt",
    title: "I Tried to Find My Business on ChatGPT. It Didn't Show Up.",
    description: "Can ChatGPT find my business? I checked mine, it didn't show up, and here's how I plan to build the proof around it.",
    date: "2026-12-06",
    cover: "/blog/find-my-business-on-chatgpt-cover.jpg",
    body: `I build websites for a living. So I assumed that if I put up a proper site for my own business, people and search tools would find it.

Then I searched for Smarter Home PH on ChatGPT, and it didn't show up.

Honestly, that worried me a lot. If someone in Pampanga asks an AI for help with a smart home and my business isn't there, I may never know I lost that customer.

## Can ChatGPT find my business?

Maybe. ChatGPT can search the web, but it needs enough clear and consistent public information to understand who you are. There's no trick that forces it to mention you.

To check yours, try these in a new chat with search turned on:

- **Your name:** "What is [business name]?"
- **Your service and area:** "Who installs smart homes in Pampanga?" Swap in your own service and city.
- **Your sources:** open the links it cites and see which sites it trusts.

Run them more than once. Answers change, so one test is only a snapshot.

## What I found on my site

I run my smart home business from Mabalacat City, and we serve Pampanga, Tarlac and Bulacan. [The site](https://smarterhomephilippines.com) already has service pages, area pages, FAQs, a sitemap and LocalBusiness schema. Nothing in robots.txt blocks the main pages.

The gaps were in trust:

- **No phone or address:** my business schema lists neither.
- **No linked profiles:** the homepage doesn't link to social pages, and the schema doesn't connect to any.
- **No reviews on the homepage:** there's a case study, but no customer voice.
- **A crowded name:** there's an older company called Smart Home Philippines with press coverage. My guess is that it's easy to mix us up.

## Proof I need to show

We run our setups at home first. My Mabalacat case study covers 7 rooms, 59 automations and 3 platforms. That's real work, but it mostly lives on my own website.

That's the uncomfortable part. My site saying I'm good isn't the same as other places saying it.

## My plan to build authority

- **Set up my Google Business Profile properly:** same name, services and service areas as the website.
- **Add clear contact details:** on the site and in the schema.
- **Claim my other listings:** Bing Places, Apple Business Connect and Facebook, all matching.
- **Ask for honest reviews:** from real customers, with no scripts and no fake ones.
- **Earn local mentions:** builders, suppliers, local directories and community pages.
- **Publish what I actually test:** real installs, real problems and what I'd do differently.
- **Check monthly:** same ChatGPT questions, plus Google Search Console.

## What about ChatGPT's Business Hub?

OpenAI opened business profile claims in beta in November 2026. [According to Forbes](https://www.forbes.com/sites/neha-mehra/2026/11/20/how-to-claim-your-business-in-chatgpt-and-get-found-across-ai-search/), online businesses have wider access, but local stores and restaurants can only claim an existing US listing for now. So for a local business here in the Philippines, I wouldn't wait on it. The basics come first.

## The honest limit

I can't promise any of this will get me mentioned. Nobody can. But clear information, matching listings and real reviews help customers even if ChatGPT never says my name.

## My verdict

Building the website was the start. Now I have to earn the proof around it.

Have you asked ChatGPT about your business yet? What did it say? If you want help checking, take a look at my [SEO and marketing services](/marketing).`,
  },
  {
    slug: "google-business-profile-holiday-hours",
    title: "Google Business Profile Holiday Hours: A Quick Checklist",
    description: "Set your Google Business Profile holiday hours, then fix your website and other listings so Christmas and New Year customers see the right times.",
    date: "2026-12-04",
    cover: "/blog/google-business-profile-holiday-hours.jpg",
    body: `A customer drives over on December 26 because Google said you were open. Your door is locked. That's an easy problem to prevent, and you don't need to be technical to do it.

Here's a checklist covering Google, your website and the other places people look.

## Decide your hours before you open any app

Write down every date from mid December to early January when your hours differ. For each one, note whether you're closed, opening late, closing early or working past midnight.

Include the dates your staff already know about but customers don't, like a half day for the team party. Christmas Day 2026 and New Year's Day 2027 both fall on a Friday, so think about the weekends right after them too.

Keep this list in one note. You'll copy from it several times.

## Set special hours on Google

Google has a feature called special hours for temporary changes. It covers changed hours, or a closure of up to 6 days in a row.

One thing to check first: your regular hours need to be set to "Open with main hours". [Google's special hours help page](https://support.google.com/business/answer/6303076?hl=en) says special hours won't show on your profile without it.

Then follow these steps:

1. Go to business.google.com and sign in to the account that manages your business.
2. Select Edit profile, then Hours.
3. Next to Special hours, select Edit.
4. Pick a suggested holiday, or add your own date.
5. Leave it marked Closed, or untick Closed and enter your hours.
6. Select Save.

Google also suggests confirming your hours on official holidays even if nothing changes. It takes a moment, and it tells customers the hours they see are meant for that day.

If you take a break in the middle of the day, you can enter two sets of hours for one date.

## Closing for a week or more

Special hours aren't built for long breaks. If you'll be closed 7 days or more, or you don't know when you'll reopen, Google says to mark the business as Temporarily closed instead.

Put a reminder in your phone for the day you come back, so you can change the status again.

## Open past midnight on New Year's Eve

A single set of special hours can't run longer than 24 hours, and a late night needs to be split at midnight.

Say you're open from 6pm on December 31 until 2am. Enter 6pm to midnight on December 31. Then enter midnight to 2am on January 1.

Watch the second day. The special hours replace your regular hours for January 1, so if you also open later that day, add those hours again. [Google's guide to editing business hours](https://support.google.com/business/answer/15300403?hl=en) is useful if your regular hours need fixing too.

## Update your website

Your website should say the same thing as Google. When the two disagree, a customer has to guess or call.

Check these spots:

- A short banner or notice near the top of your homepage
- The hours on your contact page
- The hours in your footer
- Any booking page, order form or popup that mentions opening times

Write the notice in plain words with real dates. "Closed December 25 and January 1. Open until 3pm December 24" is clearer than "Holiday hours apply". Use your own times, of course.

Avoid putting the notice only inside an image. It's hard to read on a small screen, and screen readers can't use it without a text description.

## Check the other places customers look

Google isn't the only place your hours show up. Go through whichever of these you use:

- Your Facebook page
- Your Apple Maps listing
- Your Bing listing
- Booking, delivery or directory profiles
- Your email auto reply and voicemail greeting
- The automatic reply on your website's contact form

The contact form is easy to forget. If someone writes in on December 24, a short auto reply telling them when you'll answer saves them wondering whether the message went anywhere.

## Test it like a customer

Take out your phone and search your business name. Look at the hours on your profile and tap through to your website.

Ask yourself:

- Can you see the holiday change without hunting for it?
- Do Google and your website show the same times?
- Does the call button reach the right number?
- Does the contact form send, and does the reply show the right dates?

It also helps to ask someone outside the business to do the same. They don't already know the answer, so they'll notice what's unclear.

## Clean up in January

Old holiday banners make a site look abandoned. Set a reminder for your first working day back to remove the notice, restore your auto reply and voicemail, and check that your regular hours look right everywhere.

Save your list from the first step. Next holiday, you'll only need to change the dates.

If you'd like help with your website or local search, take a look at my [SEO and marketing services](/marketing). I can start with the pages your customers see first.`,
  },
]

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug)

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
