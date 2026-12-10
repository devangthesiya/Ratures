import aTrekAndAThought from '../posts/a-trek-and-a-thought.md?raw';
import goTouchGrass from '../posts/go-touch-some-grass.md?raw';
import theRide from '../posts/the-ride-the-road-the-chai.md?raw';
import heDisappeared from '../posts/he-disappeared-let-go.md?raw';
import welcomeToMusing from '../posts/welcome-to-musing.md?raw';

const entries = [
  {
    title: "A Trek and a Thought",
    slug: "a-trek-and-a-thought",
    publishedAt: "2026-03-31T00:41:00Z",
    description: "A sunrise trek in the rain — and the quiet space where someone should have been.",
    tags: ["personal", "travel", "story"],
    type: "essay",
    readingTime: 3,
    content: aTrekAndAThought,
  },
  {
    title: "Go Touch Some Grass",
    slug: "go-touch-some-grass",
    publishedAt: "2026-03-31T00:00:00Z",
    description: "A week without social media, and what your attention span doesn't want you to know.",
    tags: ["personal", "social-media", "reflection"],
    type: "short",
    readingTime: 3,
    content: goTouchGrass,
  },
  {
    title: "The Ride, the Road, the Chai",
    slug: "the-ride-the-road-the-chai",
    publishedAt: "2026-03-14T20:47:00Z",
    description: "A motorbike, an open highway, and a roadside chai stall — sometimes the best journeys are the ones with no destination.",
    tags: ["personal", "travel", "story"],
    type: "essay",
    readingTime: 6,
    content: theRide,
  },
  {
    title: "He Disappeared. Let Go",
    slug: "he-disappeared-let-go",
    publishedAt: "2026-02-21T01:23:00Z",
    description: "A quiet story about a boy who learned to disappear — not all at once, but slowly, until no one noticed.",
    tags: ["personal", "loneliness", "story"],
    type: "essay",
    readingTime: 4,
    content: heDisappeared,
  },
  {
    title: "Welcome to Ratures",
    slug: "welcome-to-musing",
    publishedAt: "2026-02-21T01:10:00Z",
    description: "The very first post — why I built this space, what you can expect, and a little about how it all works under the hood.",
    tags: ["personal", "intro"],
    type: "essay",
    readingTime: 3,
    content: welcomeToMusing,
  }
];

// Preserve the original publication times in UTC, including on readers' local clocks.
const day = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });
const time = new Intl.DateTimeFormat('en-US', { timeStyle: 'short', timeZone: 'UTC' });
export const POSTS = entries.map(post => ({
  ...post,
  date: post.publishedAt.slice(0, 10),
  displayDate: day.format(new Date(post.publishedAt)),
  time: time.format(new Date(post.publishedAt)),
})).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
