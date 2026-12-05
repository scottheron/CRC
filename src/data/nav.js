// Main menu. Paths are React Router paths (old WordPress URLs redirect, see redirects.js).
export const nav = [
  {
    "label": "About CRC",
    "path": "/who-is-crc",
    "children": [
      {
        "label": "Your IT Department",
        "path": "/who-is-crc/team-crc"
      },
      {
        "label": "CRC Mission",
        "path": "/who-is-crc/mission-statement"
      },
      {
        "label": "Associates and Partners",
        "path": "/who-is-crc/business-references"
      },
      {
        "label": "Testimonials",
        "path": "/who-is-crc/testimonials"
      },
      {
        "label": "References",
        "path": "/who-is-crc/references"
      }
    ]
  },
  {
    "label": "Products & Services",
    "path": "/services",
    "children": [
      {
        "label": "Protected Trust Email Encryption",
        "path": "/protected-trust-email-encryption"
      },
      {
        "label": "Backup Solutions",
        "path": "/backup-solutions"
      },
      {
        "label": "Dental IT Services",
        "path": "/dental-it-services"
      },
      {
        "label": "Legal IT Services",
        "path": "/legal-it-services"
      },
      {
        "label": "Managed Services",
        "path": "/managed-services"
      }
    ]
  },
  {
    "label": "Documents",
    "path": "/documents",
    "children": [
      {
        "label": "Privacy Policy",
        "path": "/privacy-policy"
      },
      {
        "label": "CRC IT Posts",
        "path": "/category/crc-it-posts"
      },
      {
        "label": "Secure email services",
        "path": "/documents/secure-email-services"
      },
      {
        "label": "How to Cancel a Stuck Print Job",
        "path": "/documents/cancel-a-print-job-in-xp"
      },
      {
        "label": "Google Apps",
        "path": "/documents/google-apps"
      }
    ]
  },
  {
    "label": "Contact Us",
    "path": "/contact-us"
  }
];
