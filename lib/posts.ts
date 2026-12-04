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
