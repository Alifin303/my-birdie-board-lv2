import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LoginDialog } from "@/components/LoginDialog";
import { User, ArrowLeft } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { BlogScoreTrackingCTA } from "@/components/BlogScoreTrackingCTA";

const TITLE = "5 Kent Golf Courses Worth Adding to Your Bucket List";
const DESC = "Five Kent golf courses for your bucket list, from Open Championship hosts at Sandwich and Deal to a clifftop gem at North Foreland.";
const URL = "https://mybirdieboard.com/blog/kent-golf-bucket-list";
const DATE = "2026-12-04T09:00:00Z";
const link = "text-primary hover:underline";

export default function KentGolfBucketList() {
  const [showLoginDialog, setShowLoginDialog] = useState(false);

  return (
    <>
      <SEOHead
        title={TITLE}
        description={DESC}
        keywords="Kent golf courses, best golf courses in Kent, Kent golf bucket list, Royal St George's, Royal Cinque Ports, Prince's Golf Club, Littlestone, North Foreland"
        canonicalPath="/blog/kent-golf-bucket-list"
        ogType="article"
        lastModified={DATE}
      >
        <meta property="article:published_time" content={DATE} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://mybirdieboard.com/" },
              { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://mybirdieboard.com/blog" },
              { "@type": "ListItem", "position": 3, "name": TITLE, "item": URL }
            ]
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": TITLE,
            "image": "https://mybirdieboard.com/og-image.png",
            "url": URL,
            "datePublished": DATE,
            "dateModified": DATE,
            "author": { "@type": "Organization", "name": "MyBirdieBoard" },
            "publisher": { "@type": "Organization", "name": "MyBirdieBoard", "logo": { "@type": "ImageObject", "url": "https://mybirdieboard.com/lovable-uploads/5c3a0a2c-ab7e-49e8-ab39-c9e3770cc0e7.png" } },
            "mainEntityOfPage": { "@type": "WebPage", "@id": URL }
          })}
        </script>
      </SEOHead>

      <div className="min-h-screen flex flex-col bg-background">
        <header className="w-full border-b bg-card/80 backdrop-blur sticky top-0 z-30">
          <div className="container mx-auto flex items-center justify-between py-3 px-4">
            <Link to="/" className="flex items-center gap-2 font-bold text-lg text-primary">
              <img src="/lovable-uploads/5c3a0a2c-ab7e-49e8-ab39-c9e3770cc0e7.png" alt="MyBirdieBoard logo" className="w-7 h-7" />
              MyBirdieBoard
            </Link>
            <Button size="sm" variant="outline" onClick={() => setShowLoginDialog(true)}>
              <User className="w-4 h-4 mr-1" /> Log In
            </Button>
          </div>
        </header>

        <main className="flex-1">
          <article className="container mx-auto px-4 py-8 max-w-3xl">
            <BreadcrumbNav />

            <div className="mt-6 mb-8">
              <Link to="/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-4">
                <ArrowLeft className="w-4 h-4 mr-1" /> Back to Blog
              </Link>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">{TITLE}</h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6 flex-wrap">
                <span>December 4, 2026</span>
                <span>·</span>
                <span>3 min read</span>
                <span>·</span>
                <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-medium">Golf Travel</span>
                <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-medium">Golf Bucket List</span>
              </div>
            </div>

            <div className="prose prose-lg max-w-none dark:prose-invert">
              <p className="lead">
                Kent's golf coast is one of the most concentrated stretches of championship golf anywhere in Britain. Open venues sit within a short drive of each other, with a clifftop course just up the coast for good measure. This is a bucket list, so it's allowed to be ambitious: several of these are private clubs with limited visitor access, so check directly with each club before planning anything. Here are five, counting down from five to one.
              </p>

              <h2>5. <Link to="/courses/3093" className={link}>North Foreland Golf Club</Link></h2>
              <p>
                North Foreland is a clifftop downland course in Broadstairs, founded in 1903, with sea views across the course. It was used for Open Championship Final Qualifying in 2003, which is a decent endorsement for a course that rarely makes the headlines.
              </p>

              <h2>4. <Link to="/courses/3092" className={link}>Littlestone Golf Club</Link></h2>
              <p>
                Littlestone was founded in 1888 and is a traditional championship links laid out on natural dunes. It's often overshadowed by its famous neighbours along the coast, which is exactly why it earns a place on a list like this.
              </p>

              <h2>3. <Link to="/courses/3091" className={link}>Prince's Golf Club</Link></h2>
              <p>
                Prince's is a 27-hole links at Sandwich, and the course where Gene Sarazen won The Open in 1932. It sits right alongside Royal St George's, so it's a natural pairing if you're planning a Sandwich trip.
              </p>

              <h2>2. <Link to="/courses/243" className={link}>Royal Cinque Ports Golf Club</Link></h2>
              <p>
                Known locally as "Deal", Royal Cinque Ports is a Kent coast links that hosted The Open in 1909 and 1920. J.H. Taylor won the first of those, having also won the very first Open held in Kent at Royal St George's in 1894. It's regarded as one of the finest courses in the country.
              </p>

              <h2>1. <Link to="/courses/3090" className={link}>Royal St George's Golf Club</Link></h2>
              <p>
                Founded in 1887, Royal St George's has hosted The Open Championship 15 times, most recently in 2021 when Collin Morikawa won. It is the only Open venue in the south east of England, and the first course outside Scotland to host the championship. It's the obvious number one, and probably the hardest one on the list to get a tee time at.
              </p>

              <h2>How to keep track of your own bucket list</h2>
              <p>
                On MyBirdieBoard, you can add any course to your Bucket List and it appears as a red pin on your personal golf map. Log a round there and the pin turns blue and the course moves to your played list automatically. Read our guide to{" "}
                <Link to="/blog/track-golf-courses-played" className={link}>building your golf bucket list</Link>, or browse the{" "}
                <Link to="/courses" className={link}>full course directory</Link>.
              </p>
              <p>
                Which Kent course would you add that isn't here? Tell me on{" "}
                <a href="https://instagram.com/mybirdieboard" target="_blank" rel="noopener noreferrer" className={link}>Instagram</a>. If you missed it, here's the first in the series:{" "}
                <Link to="/blog/essex-golf-bucket-list" className={link}>5 Essex golf courses worth adding to your bucket list</Link>.
              </p>

              <h2>Related reading</h2>
              <ul>
                <li><Link to="/blog/essex-golf-bucket-list" className={link}>5 Essex Golf Courses Worth Adding to Your Bucket List</Link></li>
                <li><Link to="/blog/track-golf-courses-played" className={link}>Build Your Golf Bucket List: Track Every Course You've Played</Link></li>
                <li><Link to="/blog/nomadic-golfer-scoring-guide" className={link}>The Nomadic Golfer's Guide to Tracking Scores and Handicap</Link></li>
              </ul>
            </div>

            <div className="mt-10">
              <BlogScoreTrackingCTA />
            </div>
          </article>
        </main>

        <LoginDialog open={showLoginDialog} onOpenChange={setShowLoginDialog} />
      </div>
    </>
  );
}
