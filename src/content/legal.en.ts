// Copied 1:1 from the app repo (i18n/legal.en.ts). {{ADDRESS}} and {{PHONE}}
// are filled at build time, see src/content/contact.ts.
export default {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: January 2027',
    section1Title: '1. Data Controllers',
    section1Body:
      'Meiko Keanu Gabriel Klingele and Jonas Peter Brunke\n{{ADDRESS}}\nE-mail: ept.dev@outlook.de\n\nWe develop and run EPT together and are both responsible for processing your data.',
    section2Title: '2. Overview',
    section2Body:
      'This Privacy Policy explains which personal data we collect in the app "EPT - Outperform Yourself" ("EPT" or "the App"), how we process it and which rights you have. We do not sell your data and do not use it for advertising.',
    section3Title: '3. Minimum Age',
    section3Body:
      'You must be at least 16 years old to use EPT.',
    section4Title: '4. Data We Collect',
    section4Body:
      '',
    section4_1Title: '4.1 Registration and Sign In',
    section4_1Body:
      'Depending on your sign in method we collect:\n\nApple Sign In: your Apple ID (name and e-mail address, if you share them). Apple may let you hide your e-mail address.\nGoogle Sign In: your name and e-mail address from your Google account.\nE-mail sign in: your e-mail address and a password of your choice (stored encrypted).\n\nDuring setup we also ask for your first name and your date of birth. We need the date of birth because EPT may only be used from the age of 16.\n\nLegal basis: Art. 6(1)(b) GDPR (performance of contract).',
    section4_2Title: '4.2 Body Data (Health Data)',
    section4_2Body:
      'During setup we ask for your gender, body height and body weight, because rank thresholds and points for bodyweight exercises depend on them. You can also voluntarily add your weight history, a goal weight and your energy level before a workout. This information can be health data within the meaning of Art. 9 GDPR.\n\nLegal basis: your explicit consent, Art. 6(1)(a) and Art. 9(2)(a) GDPR. You give it during setup or once in the app. You can withdraw it at any time with effect for the future by writing to us or deleting your account. Without this data points, ranks and progress cannot be calculated.',
    section4_3Title: '4.3 Training Data',
    section4_3Body:
      'We store the data you enter while using the App: workouts (exercises, sets, reps, weights, duration), personal records, points and rank, workout plans, favourite and custom exercises, streak data, breaks, notes and your settings (for example card designs and app design).\n\nLegal basis: Art. 6(1)(b) GDPR (performance of contract).',
    section4_4Title: '4.4 Photos and Videos (Form Updates)',
    section4_4Body:
      'You can voluntarily upload photos and videos of your training progress. Only you can see them, they are stored in your personal area at Supabase in Frankfurt am Main (EU). As body photos can allow conclusions about your health, your explicit consent from section 4.2 applies here as well.\n\nLegal basis: Art. 6(1)(a) and Art. 9(2)(a) GDPR (consent).',
    section4_5Title: '4.5 Device and Technical Data',
    section4_5Body:
      'When you use the App the following is collected automatically: device type and operating system, app version, time zone, language setting.\n\nLegal basis: Art. 6(1)(f) GDPR (legitimate interest in providing and improving the App).',
    section4_6Title: '4.6 Storage on Your Device',
    section4_6Body:
      'So that the App loads quickly and already loaded content can be shown without internet, EPT keeps a copy of your data on your device. This copy is not passed on to third parties and is removed when you delete the App.',
    section4_7Title: '4.7 Sharing Cards',
    section4_7Body:
      'When you share your EPT Card or Workout Card, the App creates an image on your device and opens the iOS share sheet. You decide where the image goes, we do not learn about it.',
    section4_8Title: '4.8 Sharing training plans',
    section4_8Body:
      'When you share a training plan, we create a link with a code for it. Anyone who knows the link can see the name of the plan, the training days and the exercises it contains, in the App or on our website ept-performance.de. The link always shows the current state of the plan. Your training data and custom exercises are not shared. So please do not put personal details into the name of a plan you share.\n\nLegal basis: Art. 6(1)(b) GDPR (performance of contract).',
    section5Title: '5. Notifications',
    section5Body:
      'The App can send you notifications, for example training reminders, streak alerts, rank ups and the rest timer. They are scheduled on your device. You are asked for permission first and can switch them off at any time in the App or in your device settings.\n\nLegal basis: Art. 6(1)(a) GDPR (consent).',
    section6Title: '6. Subscriptions (EPT Pro)',
    section6Body:
      '',
    section6_1Title: '6.1 Apple In-App Purchase',
    section6_1Body:
      'Purchases of EPT Pro are handled through Apple In-App Purchase. Payment is processed exclusively by Apple. We do not receive any payment data from you.',
    section6_2Title: '6.2 RevenueCat',
    section6_2Body:
      'We use RevenueCat, Inc. (San Francisco, USA) to manage subscriptions. RevenueCat processes: a user ID, purchase receipts and subscription status, device type and operating system. RevenueCat is certified under the EU-US Data Privacy Framework.\n\nLegal basis: Art. 6(1)(b) GDPR (performance of contract).',
    section7Title: '7. Hosting and Database',
    section7Body:
      '',
    section7_1Title: '7.1 Supabase (Database and Sign In)',
    section7_1Body:
      'Your data is stored at Supabase, sign in is handled by Supabase Auth. The server location is Frankfurt am Main, Germany (EU). Supabase encrypts data in transit (TLS) and at rest. Row Level Security ensures that only you can access your own data.',
    section7_2Title: '7.2 Supabase Storage (Media Files)',
    section7_2Body:
      'Photos and videos you upload are stored via Supabase Storage in Frankfurt am Main (EU).\n\nForm Updates: access is restricted to your account. Legal basis: see section 4.4.\n\nPhotos of custom exercises: these images can be opened through a long, randomly generated link. We do not publish the link, but anyone who knows it can open the image without signing in. Please do not upload photos there that show recognizable people. Legal basis: Art. 6(1)(b) GDPR (performance of contract).',
    section7_3Title: '7.3 Resend (e-mail delivery)',
    section7_3Body:
      'We send confirmation codes and password reset e-mails through the service Resend (USA). Resend processes your e-mail address and the content of the e-mail. Resend is certified under the EU-US Data Privacy Framework, and the European Commission\'s Standard Contractual Clauses also apply.\n\nLegal basis: Art. 6(1)(b) GDPR (performance of contract).',
    section7_4Title: '7.4 GitHub (Backups)',
    section7_4Body:
      'To prevent data loss in case of an error or outage, we create a backup of the database every night and store it in a non-public area at GitHub, Inc. (USA). It contains your account data, including your e-mail address, your encrypted password, training data and body data, but no photo or video files. Each backup is deleted automatically after 30 days.\n\nLegal basis: Art. 6(1)(f) GDPR (legitimate interest in the security of the data), for body data your consent from section 4.2.',
    section8Title: '8. Transfers to Third Countries',
    section8Body:
      'The following services may process data outside the EU: RevenueCat (USA) under the EU-US Data Privacy Framework, Apple (USA) for Apple Sign In and in-app purchases, Google (USA) for Google Sign In, Resend (USA) for sending e-mails, GitHub (USA) for backups. Adequacy decisions under Art. 45 GDPR or appropriate safeguards under Art. 46 GDPR apply.',
    section8_1Title: '8.1 Test Phase via TestFlight',
    section8_1Body:
      'While EPT is in its test phase, the App is distributed through Apple TestFlight. Apple processes data under its own privacy policy. If you send feedback or crash reports through TestFlight, we receive them with the information you provide (for example e-mail address, device, screenshot) and use them only to fix bugs and improve the App. When the test phase ends, test data may be deleted or reset after prior notice.\n\nLegal basis: Art. 6(1)(f) GDPR (legitimate interest in a working App).',
    section9Title: '9. Your Rights',
    section9Body:
      'You have the right to access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction (Art. 18), data portability (Art. 20), objection (Art. 21) and to withdraw your consents (Art. 7(3)). You can delete your account in the App at any time, which removes all your data including uploaded media. See section 12 for backups and purchase data.\n\nTo exercise your rights write to: ept.dev@outlook.de',
    section10Title: '10. Right to Lodge a Complaint',
    section10Body:
      'You have the right to lodge a complaint with a data protection supervisory authority, for example the Berlin Commissioner for Data Protection and Freedom of Information, Alt-Moabit 59-61, 10555 Berlin, Germany.',
    section11Title: '11. Data Security',
    section11Body:
      'We protect your data with encrypted transfer (TLS), encrypted storage, Row Level Security and secure sign in. No service can guarantee absolute security, we will inform you of any incident as required by law.',
    section12Title: '12. Retention',
    section12Body:
      'Your data is stored as long as your account exists. When you delete your account, all personal data including training data, body data and uploaded media is deleted from the App and the database. Backups (section 7.4) still contain it for up to 30 days afterwards.\n\nPurchase data for a subscription may be stored longer by Apple and RevenueCat, for example due to statutory retention periods or while a subscription is still running.',
    section13Title: '13. Changes',
    section13Body:
      'We update this Privacy Policy when the App or the law changes. You always find the current version in the App.',
    section14Title: '14. Contact',
    section14Body:
      'For privacy questions contact us at:\nMeiko Keanu Gabriel Klingele and Jonas Peter Brunke\n{{ADDRESS}}\nE-mail: ept.dev@outlook.de',
  },
  terms: {
    title: 'Terms of Use',
    updated: 'Last updated: January 2027',
    section1Title: '1. Scope',
    section1Body:
      'These Terms of Use apply to the use of the app "EPT - Outperform Yourself" ("EPT" or "the App"), provided by:\n\nMeiko Keanu Gabriel Klingele\n{{ADDRESS}}\nE-mail: ept.dev@outlook.de\n\nEPT is developed jointly by Meiko Keanu Gabriel Klingele and Jonas Peter Brunke.\n\nBy registering and using the App you accept these Terms of Use. In addition, Apple\'s Standard License Agreement for Licensed Applications (Standard EULA) applies: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/\n\nIf they conflict, these Terms of Use take precedence.',
    section1_1Title: '1.1 Test Phase',
    section1_1Body:
      'EPT has not been released yet. The App is provided free of charge during a test phase to selected people only, via Apple TestFlight. During the test phase the following also applies:\n\nPre-release version: the App may contain bugs. Features, points and ranks may change or be removed.\nData: data may be lost or reset. Keep your own copy of important content such as photos. We will tell you before a planned reset.\nNo availability promise: there is no right to availability, continuation or a later release. We can end the test phase and your test access at any time.\nUnlocked features: Pro features unlocked for free during the test phase end with the test phase, there is no right to a permanent unlock.\nFeedback: we may use feedback, ideas and bug reports free of charge and without naming you to improve the App.\nConfidentiality: do not pass on your test access. Please only publish anything about the test version (screenshots, videos, posts) after agreeing with us. If you receive something in return, for example a free unlock, you must label such posts as advertising.\nLiability: as the test version is provided free of charge, we are only liable for intent and gross negligence. Liability for injury to life, body or health, under the Product Liability Act and for fraudulently concealed defects remains unaffected.',
    section2Title: '2. Description of the App',
    section2Body:
      'EPT is a tracking app for strength training. You can log workouts (exercises, sets, reps, weights), track personal records, measure your progress with points, ranks, streak and Ghost Mode, use workout plans, document body data and form updates, view statistics and design and share cards.',
    section3Title: '3. Minimum Age',
    section3Body:
      'You must be at least 16 years old to use EPT.',
    section4Title: '4. Registration',
    section4Body:
      'You need to register to use the App. You can sign in with Apple Sign In, Google Sign In or e-mail and password. You are responsible for the accuracy of your details and the security of your account.',
    section5Title: '5. Free and Paid Use',
    section5Body:
      '',
    section5_1Title: '5.1 Basic (free)',
    section5_1Body:
      'The basic version of the App is free. Some features are reserved for EPT Pro.',
    section5_2Title: '5.2 EPT Pro (paid)',
    section5_2Body:
      'EPT Pro is available as a monthly and yearly subscription. Current prices and features are shown in the App before you buy. Purchases are handled through Apple In-App Purchase, Apple\'s terms apply. Subscriptions renew automatically unless you cancel at least 24 hours before the end of the current period. You can cancel at any time in your Apple ID settings. If we offer free months, you will see this before you buy. Unless you cancel at least 24 hours before they end, the subscription automatically continues as a paid subscription. Deleting the App or your EPT account does not cancel a subscription. Refunds are requested directly from Apple.',
    section6Title: '6. Rights and Obligations',
    section6Body:
      '',
    section6_1Title: '6.1 Permitted Use',
    section6_1Body:
      'You may use the App for personal, non-commercial purposes only.',
    section6_2Title: '6.2 Prohibited Use',
    section6_2Body:
      'You must not decompile, reverse engineer or extract the source code of the App; use the App for unlawful purposes; access it in an automated way; upload content that violates the law or the rights of others; manipulate the points or rank system.',
    section6_3Title: '6.3 Your Content and Sharing',
    section6_3Body:
      'You are responsible for all content you create or upload in the App (custom exercises, notes, photos, videos). Do not upload recordings of other people without their consent. If you publish cards through the share feature, you are responsible for that publication.',
    section7Title: '7. Availability',
    section7Body:
      'We aim for high availability but cannot guarantee it. An internet connection is required to save workouts and data. Some already loaded content can also be viewed offline. Maintenance or technical issues may cause temporary limitations.',
    section8Title: '8. Health Notice',
    section8Body:
      'EPT is a tool to document your training and does not replace advice from a doctor, physiotherapist or qualified trainer. Points, ranks, Ghost Mode and streak are meant to motivate you and are not a request to train heavier, more often or through pain. Use proper technique, increase weights carefully and listen to your body. You train at your own risk. If you have health issues, pre-existing conditions, injuries or are pregnant, ask a doctor first whether and how you may train.',
    section9Title: '9. Liability',
    section9Body:
      '',
    section9_1Title: '9.1 Limitation of Liability',
    section9_1Body:
      'We are fully liable for intent and gross negligence, for injury to life, body or health and under the Product Liability Act. For slight negligence we are only liable for breaches of essential contractual obligations, limited to the foreseeable, typically occurring damage.',
    section9_2Title: '9.2 No Liability for Training Results',
    section9_2Body:
      'We do not guarantee any particular training results. Points, ranks and percentages are meant to motivate you and are not an objective or medical assessment of performance.',
    section10Title: '10. Account Deletion',
    section10Body:
      'You can delete your account in the App at any time. All your data is removed, including training data, body data, custom exercises and uploaded media. This cannot be undone. The Privacy Policy explains how long backups are kept.',
    section11Title: '11. Changes to the Terms',
    section11Body:
      'We may change these Terms of Use, for example as the App evolves. We will inform you of material changes in the App before they apply.',
    section12Title: '12. Applicable Law',
    section12Body:
      'German law applies. Mandatory consumer protection provisions of the country in which you have your habitual residence remain unaffected.',
    section13Title: '13. Severability',
    section13Body:
      'If individual provisions of these Terms of Use are invalid, the validity of the remaining provisions remains unaffected.',
    section14Title: '14. Contact',
    section14Body:
      'Meiko Keanu Gabriel Klingele\n{{ADDRESS}}\nE-mail: ept.dev@outlook.de',
  },
  imprint: {
    title: 'Legal Notice',
    section1Title: 'Provider',
    section1Body:
      'Meiko Keanu Gabriel Klingele\n{{ADDRESS}}\n\n{{PHONE}}E-mail: ept.dev@outlook.de\n\nEPT - Outperform Yourself is developed jointly by Meiko Keanu Gabriel Klingele and Jonas Peter Brunke.',
    section2Title: 'Consumer Dispute Resolution',
    section2Body:
      'We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.',
  },
};
