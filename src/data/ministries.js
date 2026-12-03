import { getMinistryImage } from './images'

// slug = the photo filename in src/assets/images/ministries/ (e.g. youth.jpg).
// If no photo exists yet, the card shows a coloured placeholder automatically.
const ministryList = [
  {
    id: 1,
    slug: 'kids-church',
    title: 'Kids Church',
    description: 'A fun, safe space where children learn about God through age-appropriate teaching, worship, and play.',
    meetingTime: 'Sundays, 9:00 AM',
  },
  
  {
    id: 3,
    slug: 'campus-connect',
    title: 'Campus Connect',
    description: 'A community for young adults navigating life, career, and faith together.',
    meetingTime: 'Wednesdays, 6:00 PM',
  },
  {
    id: 4,
    slug: 'mens-ministry',
    title: "Men's Ministry",
    description: 'Building strong men of God through fellowship, accountability, and discipleship.',
    meetingTime: 'Saturdays, 8:00 AM (monthly)',
  },
  {
    id: 5,
    slug: 'womens-ministry',
    title: "Women's Ministry",
    description: 'Encouraging and equipping women to grow spiritually and walk boldly in their purpose.',
    meetingTime: '3rd Saturday of the Month, 6:00 PM',
  },
  {
    id: 6,
    slug: 'worship-team',
    title: 'Worship Team',
    description: "Leading the church into God's presence through music, song, and creative arts.",
    meetingTime: 'Thursdays, 6:00 PM (rehearsal)',
  },
  {
    id: 7,
    slug: 'prayer-ministry',
    title: 'Prayer Ministry',
    description: 'Standing in the gap for our church and community through consistent, dedicated prayer.',
    meetingTime: 'Wednesday 6:00 PM, Sunday 8:30 AM',
  },
  {
    id: 8,
    slug: 'outreach',
    title: 'Outreach',
    description: 'Taking the love of Christ beyond our walls through community service and evangelism.',
    meetingTime: 'Monthly — see notice board',
  },
]

// Attach each ministry's photo (or null) so pages can just use ministry.image
const ministries = ministryList.map((ministry) => ({
  ...ministry,
  image: getMinistryImage(ministry.slug),
}))

export default ministries
