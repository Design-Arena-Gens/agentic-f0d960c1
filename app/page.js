const calendar = [
  {
    day: "Monday",
    date: "July 8",
    theme: "Highlight Reel Kickoff",
    goal: "Drive awareness of the overall event coverage and re-engage attendees.",
    assets: ["30s hero reel", "Event logo lockup", "Beat-driven soundtrack"],
    linkedin: `🎬 **Future Founders Summit 2024 – Highlights are live!**

Last week we partnered with the Future Founders Summit in Austin to document three days of immersive workshops, founder spotlights, and late-night collaboration. We crafted a high-energy highlight reel that stitches together keynote moments, tactile breakout sessions, and the electricity of pitch night.

▶️ Watch the 30-second recap to feel the momentum that carried through the entire summit, and stick around — we’re releasing story-driven clips all week.`,
    instagram: `Future Founders Summit 2024 in 30 seconds ⚡️

From sunrise strategy sessions to the neon-lit pitch night, this reel is everything we loved about Austin last week. Tap the link in bio for the full recap and stay tuned for deeper dives all week. #FutureFoundersSummit #EventVideography #AustinTech`
  },
  {
    day: "Tuesday",
    date: "July 9",
    theme: "Speaker Spotlight",
    goal: "Position the studio as storytellers who elevate speaker narratives.",
    assets: ["Vertical clip (45s)", "Subtitle burn-in", "Lower-thirds pack"],
    linkedin: `🎤 Speaker storytelling matters.

When we filmed at Future Founders Summit 2024, we built cinematic speaker profiles that bring viewers into the room. Today’s drop captures Dr. Maya Kim’s electrifying session on resilient leadership — layered with authentic attendee reactions and clean motion graphics for context.

If your event strategy includes marquee speakers, let’s chat about how to translate their message into evergreen video assets.`,
    instagram: `Speaker Spotlight: Dr. Maya Kim bringing the energy on resilient leadership. We captured this with a 2-cam setup + motorized slider for movement, then overlaid attendee reactions to keep the pace alive. Full clip in stories. #SpeakerSeries #EventProduction`
  },
  {
    day: "Wednesday",
    date: "July 10",
    theme: "Behind the Scenes",
    goal: "Humanize the production process and highlight collaboration.",
    assets: ["Photo carousel (5 frames)", "Grain overlay preset"],
    linkedin: `🏃‍♀️ Behind the scenes from Future Founders Summit 2024.

Our crew ran a five-person unit covering simultaneous tracks. Swipe through to see:
- Coordinating live switching for the main stage
- A roaming gimbal capturing attendee interviews
- Our media wrangler organizing footage in real time
- Lighting tweaks before pitch night
- The 2am data offload (iced coffee mandatory)

Every polished deliverable starts with intentional logistics.`,
    instagram: `There’s the final film… and then there’s the hustle to get it. BTS from Future Founders Summit with our crew in full sprint. Swipe for gear geekery and the 2am card dump. 🎥💾 #BTS #SetLife #EventFilmmaker`
  },
  {
    day: "Thursday",
    date: "July 11",
    theme: "Attendee Testimonials",
    goal: "Demonstrate social proof captured through on-site interviews.",
    assets: ["Testimonial supercut (60s)", "Transcript for captions"],
    linkedin: `🙌 Attendee voices sell the experience better than any brochure.

We pre-scheduled pop-up testimonial booths at Future Founders Summit 2024, capturing founders moments after their sessions. The result: a 60-second social cut where energy jumps off the screen, paired with clean animated captions for silent autoplay.

Planning a 2024/25 conference? Let’s blueprint how to capture attendee stories while the inspiration is fresh.`,
    instagram: `Founder reactions from the summit hit different. We grabbed these quotes minutes after each session so the excitement was still in the air. Sound on for the goosebumps. 🔊 #TestimonialTuesday (on a Thursday) #FounderStories`
  },
  {
    day: "Friday",
    date: "July 12",
    theme: "Data & Results",
    goal: "Share quantifiable value and performance stats.",
    assets: ["Infographic slide", "Engagement metrics overlay"],
    linkedin: `📊 Results from the Future Founders Summit deliverables, one week out:
- 168,400 organic impressions across LinkedIn + IG
- 32 qualified booking inquiries for 2025 tickets
- 18% lift in newsletter signups attributed to video embeds

We build content strategies that extend your event well beyond closing remarks.`,
    instagram: `Wins from Future Founders Summit week:
168k organic impressions
32 booking inquiries
18% newsletter lift
Stats worth celebrating. Let’s keep your event momentum rolling. #EventMarketing #VideoResults`
  },
  {
    day: "Saturday",
    date: "July 13",
    theme: "Mini-Doc Teaser",
    goal: "Build anticipation for long-form deliverable and extend lifecycle.",
    assets: ["15s teaser", "Animated typography"],
    linkedin: `🎞️ We’re crafting a 4-minute mini documentary on the founders who pitched during the summit’s finale. Here’s a fifteen-second teaser featuring the build-up to the winning pitch.

Long-form storytelling keeps your community connected between major tentpoles.`,
    instagram: `Mini-doc teaser is live. This one follows the pitch night finalists as they prep backstage. Full film drops next week — make sure alerts are on. 🔔 #MiniDoc #PitchNight #FutureFounders`
  },
  {
    day: "Sunday",
    date: "July 14",
    theme: "Community Engagement",
    goal: "Spark conversation and gather UGC for future use.",
    assets: ["Question prompt graphic", "User-submitted photos"],
    linkedin: `🤝 Community check-in.

To close out Future Founders Summit week, we’re asking attendees and partners to share the moment that stuck with them most. Drop your snapshot or takeaway in the comments — we’re curating a community reel from the responses.`,
    instagram: `Future Founders fam — what moment stays with you a week later? Comment or DM your clips so we can feature you in the community reel we’re cutting. 💬 #CommunitySunday #FutureFounders`
  }
];

export default function Page() {
  return (
    <main className="page">
      <header className="header">
        <h1>Future Founders Summit 2024 Social Content Calendar</h1>
        <p className="intro">
          Seven-day rollout plan featuring dual-platform copy tailored for
          LinkedIn and Instagram. Each post leverages assets captured and
          produced on-site during the Future Founders Summit 2024 in Austin,
          Texas.
        </p>
      </header>

      <section className="calendar">
        {calendar.map((item) => (
          <article key={item.day} className="day-card">
            <div className="day-heading">
              <h2>
                {item.day} · {item.date}
              </h2>
              <span className="badge">{item.theme}</span>
            </div>

            <p className="goal">
              <strong>Objective:</strong> {item.goal}
            </p>

            <div className="channel">
              <span className="channel-title">LinkedIn Copy</span>
              <div className="post-copy">{item.linkedin}</div>
            </div>

            <div className="channel">
              <span className="channel-title">Instagram Copy</span>
              <div className="post-copy">{item.instagram}</div>
            </div>

            <div className="asset-highlights">
              {item.assets.map((asset) => (
                <span key={asset} className="badge">
                  {asset}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>

      <p className="footer-note">
        Tip: Schedule LinkedIn posts for morning release (8:30 AM CT) and
        Instagram posts for early evening (6:00 PM CT) to mirror peak engagement
        from the live event.
      </p>
    </main>
  );
}
