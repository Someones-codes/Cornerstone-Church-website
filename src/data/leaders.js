import { getLeaderImage } from './images'

// Add leaders here. slug = photo filename in src/assets/images/leaders/ (optional).
// While this list is empty, the About page shows "coming soon".
//
// Example:
// { id: 1, slug: 'pastor-john', name: 'Pastor John Doe', title: 'Senior Pastor', bio: 'A short bio.' },
const leaderList = []

const leaders = leaderList.map((leader) => ({
  ...leader,
  image: getLeaderImage(leader.slug),
}))

export default leaders
