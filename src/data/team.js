import { withBase } from '../lib/url'
// The team, in the order shown on the site. Drives the Team page and the
// home page "Your Own IT Department" tab. bioSlug links to /who-is-crc/team-crc/<bioSlug>.
const TEAM = [
  {
    "name": "James Cosgrove",
    "title": "CEO (USN Veteran)",
    "photo": "images/team/James-Knew.jpg",
    "bioSlug": "bio-james-cosgrove"
  },
  {
    "name": "Toby D.",
    "title": "COO",
    "photo": "images/team/Toby-Knew.jpg",
    "bioSlug": "bio-toby"
  },
  {
    "name": "Celeste C.",
    "title": "Accounting and HR",
    "photo": "images/team/Celeste-New.jpg",
    "bioSlug": "bio-celeste-c"
  },
  {
    "name": "Stephanie S.",
    "title": "Accounting",
    "photo": "images/team/Stephanie-Small.jpg",
    "bioSlug": null
  },
  {
    "name": "Mike W.",
    "title": "Director of IT Security",
    "photo": "images/team/Mike-New.jpg",
    "bioSlug": "bio-mike"
  },
  {
    "name": "Nick W.",
    "title": "CTO",
    "photo": "images/team/NickW-New.jpg",
    "bioSlug": "bio-nick-w"
  },
  {
    "name": "David B.",
    "title": "Senior System Specialist (USMC Veteran)",
    "photo": "images/team/David-new.jpg",
    "bioSlug": "bio-david-b"
  },
  {
    "name": "Liam M.",
    "title": "IT Implementations Manager",
    "photo": "images/team/Liam-New.jpg",
    "bioSlug": null
  },
  {
    "name": "Matthew T.",
    "title": "Senior System Specialist",
    "photo": "images/team/Matthew-New.jpg",
    "bioSlug": "bio-matthew-t"
  },
  {
    "name": "Justin H.",
    "title": "Senior Systems Specialist",
    "photo": "images/team/Justin-knew.jpg",
    "bioSlug": null
  },
  {
    "name": "Sam H.",
    "title": "Tech Senior Systems Specialist",
    "photo": "images/team/Sam-H-Small.jpg",
    "bioSlug": null
  },
  {
    "name": "Jordan R.",
    "title": "Senior Systems Specialist",
    "photo": "images/team/jordan-sm.jpg",
    "bioSlug": null
  },
  {
    "name": "Daniel G.",
    "title": "Tech",
    "photo": "images/team/Daniel-new.jpg",
    "bioSlug": "bio-daniel-gleason"
  },
  {
    "name": "Scott H.",
    "title": "Tech",
    "photo": "images/team/Scott-H-SM.jpg",
    "bioSlug": null
  },
  {
    "name": "Nico L.",
    "title": "Senior Systems Specialist",
    "photo": "images/team/Nico-SM.jpg",
    "bioSlug": null
  },
  {
    "name": "Nicolas M.",
    "title": "Tech",
    "photo": "images/team/Nicholas-SM.jpg",
    "bioSlug": null
  },
  {
    "name": "Joe C.",
    "title": "Tech",
    "photo": "images/team/Joe-SM.jpg",
    "bioSlug": null
  },
  {
    "name": "Denny C.",
    "title": "Tech",
    "photo": "images/team/Denny-Cha-SM.jpg",
    "bioSlug": null
  },
  {
    "name": "Teddy S.",
    "title": "Tech",
    "photo": "images/team/Teddy-Smaling-SM.jpg",
    "bioSlug": null
  },
  {
    "name": "Nabeel",
    "title": "Tech",
    "photo": "images/team/Nabeel-SM.jpg",
    "bioSlug": null
  },
  {
    "name": "Makana",
    "title": "Jr Tech",
    "photo": "images/team/Makana-small.jpg",
    "bioSlug": null
  },
  {
    "name": "Allan",
    "title": "Jr Tech (USN Veteran)",
    "photo": "images/team/Allan-SM.jpg",
    "bioSlug": null
  },
  {
    "name": "Tyler",
    "title": "Jr Tech",
    "photo": "images/team/Tyler-SM.jpg",
    "bioSlug": null
  },
  {
    "name": "Rhett M.",
    "title": "Helpdesk",
    "photo": "images/team/Rhett-SM.jpg",
    "bioSlug": null
  },
  {
    "name": "Austin B.",
    "title": "Helpdesk",
    "photo": "images/team/Austin-SM.jpg",
    "bioSlug": null
  },
  {
    "name": "Sean A.",
    "title": "Helpdesk",
    "photo": "images/team/Sean-A-new.jpg",
    "bioSlug": null
  },
  {
    "name": "Brittany",
    "title": "Facilitator of Many Important Things",
    "photo": "images/team/Brittany-SM.jpg",
    "bioSlug": null
  },
  {
    "name": "Rey",
    "title": "COH (Cheif Office Hound)",
    "photo": "images/team/Rey-sm.jpg",
    "bioSlug": null
  },
  {
    "name": "Cooper",
    "title": "EOH (Executive Office Hound)",
    "photo": "images/team/Cooper-the-Dog-small.jpg",
    "bioSlug": null
  }
];

export const team = TEAM.map((member) => ({
  ...member,
  photo: withBase("/" + member.photo),
  bioPath: member.bioSlug ? `/who-is-crc/team-crc/${member.bioSlug}` : null,
}));
