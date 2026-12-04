import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LoginDialog } from "@/components/LoginDialog";
import { User, ArrowLeft } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { BlogScoreTrackingCTA } from "@/components/BlogScoreTrackingCTA";

const TITLE = "5 Essex Golf Courses Worth Adding to Your Bucket List";
const DESC = "Five Essex golf courses worth adding to your bucket list, from Harry Colt's Thorndon Park to Henry Cotton's first ever design at Abridge.";
const URL = "https://mybirdieboard.com/blog/essex-golf-bucket-list";
const DATE = "2026-12-03T10:00:00Z";
const link = "text-primary hover:underline";

export default function EssexGolfBucketList() {
  const [showLoginDialog, setShowLoginDialog] = useState(false);

  return (
    <>
      <SEOHead
        title={TITLE}
        description={DESC}
        keywords="Essex golf courses, best golf courses in Essex, Essex golf bucket list, Thorndon Park golf, Orsett golf club, Chelmsford golf club, Chigwell golf club, Abridge golf"
        canonicalPath="/blog/essex-golf-bucket-list"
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
                <span>December 3, 2026</span>
                <span>·</span>
                <span>3 min read</span>
                <span>·</span>
                <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-medium">Golf Travel</span>
                <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-medium">Golf Bucket List</span>
              </div>
            </div>

            <div className="prose prose-lg max-w-none dark:prose-invert">
              <p className="lead">
                Essex doesn't get the golf-trip headlines that Surrey or the Kent coast do, but look closer and the county is full of courses with real pedigree: Open qualifying venues, layouts by some of the biggest names in golf architecture, and even rare heathland in what is mostly clay country. Here are five worth putting on your list, counting down from five to one.
              </p>
              <p>Visitor access varies from club to club, so check directly before planning a round.</p>

              <h2>5. <Link to="/courses/56" className={link}>Abridge Golf &amp; Country Club</Link></h2>
              <p>
                Abridge was Henry Cotton's first ever course design, opened in the 1960s. Cotton won The Open three times, so there's something satisfying about playing the first course he ever put his name to. It's also an Open Championship Regional Qualifying course, which tells you the test is a serious one.
              </p>

              <h2>4. <Link to="/courses/2333" className={link}>Chigwell Golf Club</Link></h2>
              <p>
                Chigwell is a parkland design from 1924 by F.G. Hawtree and J.H. Taylor, set on the edge of Epping Forest country. Taylor was a five-time Open champion, so this is a course with proper golfing DNA in its routing, in a county better known for other things.
              </p>

              <h2>3. <Link to="/courses/1616" className={link}>Chelmsford Golf Club</Link></h2>
              <p>
                Founded in 1893, Chelmsford is one of the oldest clubs in the county, with the layout later reworked by Harry Colt. It's a tight, testing parkland track rather than a long one, the kind of course where accuracy matters more than distance and where a good score feels properly earned.
              </p>

              <h2>2. <Link to="/courses/240" className={link}>Orsett Golf Club</Link></h2>
              <p>
                Most of Essex sits on clay, which makes Orsett something of a rarity: a heathland course, designed by James Braid in 1899. It's an Open Championship Regional Qualifying venue, and it's the one on this list most often mentioned when people talk about the best courses in the county outside the top spot.
              </p>

              <h2>1. <Link to="/courses/150" className={link}>Thorndon Park Golf Club</Link></h2>
              <p>
                Thorndon Park is a Harry Colt design from 1920, laid out across 240 acres of ancient deer park. It plays to a par of 71 and is regularly rated as the best course in Essex. If you only add one Essex course to your list, this is the one.
              </p>

              <h2>How to keep track of your own bucket list</h2>
              <p>
                A list like this is easy to start and surprisingly hard to keep track of. On MyBirdieBoard, you can add any course to your Bucket List and it appears as a red pin on your personal golf map. Log a round there and the pin turns blue and the course moves to your played list automatically. If you want to see how it works, read our guide to{" "}
                <Link to="/blog/track-golf-courses-played" className={link}>building your golf bucket list</Link>, or browse the{" "}
                <Link to="/courses" className={link}>full course directory</Link>.
              </p>
              <p>
                Which Essex course would you add that isn't here? Tell me on{" "}
                <a href="https://instagram.com/mybirdieboard" target="_blank" rel="noopener noreferrer" className={link}>Instagram</a>. Next up is Kent:{" "}
                <Link to="/blog/kent-golf-bucket-list" className={link}>5 Kent golf courses worth adding to your bucket list</Link>.
              </p>

              <h2>Related reading</h2>
              <ul>
                <li><Link to="/blog/kent-golf-bucket-list" className={link}>5 Kent Golf Courses Worth Adding to Your Bucket List</Link></li>
                <li><Link to="/blog/track-golf-courses-played" className={link}>Build Your Golf Bucket List: Track Every Course You've Played</Link></li>
                <li><Link to="/blog/nomadic-golfer-scoring-guide" className={link}>The Nomadic Golfer's Guide to Tracking Scores and Handicap</Link></li>
                <li><Link to="/blog/course-leaderboards" className={link}>Golf Course Leaderboards: Compete Without Playing Together</Link></li>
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
