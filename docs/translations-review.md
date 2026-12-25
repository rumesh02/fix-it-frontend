# FixIT translations review

Every text the website shows, in English and Sinhala, generated from `messages/en.json` and
`messages/si.json` (the privacy policy and terms: `messages/legal.*.json`). Edit the JSON files, not this table; regenerate it with
`python scripts/i18n-review.py`.

- Tone: natural, polite Sri Lankan Sinhala (කරුණාකර …, … කරන්න), short enough for the same box as the English.
- `{name}` style placeholders are filled in by the app and must stay in both languages.
- `one` / `other` keys are plural forms; Sinhala usually needs the same text for both.
- 2360 texts in 40 groups.

## Glossary

| English | Sinhala | Note |
| --- | --- | --- |
| FixIT | FixIT | Brand name, never translated. |
| NIC | NIC | National Identity Card, kept as the acronym Sri Lankans use. |
| BR (business registration) | BR | Kept as the acronym; spelled out where it is a document name. |
| job | වැඩ / වැඩය | Plain everyday word rather than රැකියාව (employment). |
| quotation | මිල ගණන | What a professional sends: price, time and plan. |
| professional | වෘත්තිකයා | The person or company doing the work. |
| service provider | සේවා සපයන්නා |  |
| customer | පාරිභෝගිකයා |  |
| verified | තහවුරු කළ | Checked by the FixIT team. |
| dispute | පැමිණිල්ල | Opened when the two sides cannot agree. |
| review / rating | සමාලෝචනය / ශ්‍රේණිගත කිරීම |  |
| portfolio | කෘති සංග්‍රහය |  |
| shortlist | කෙටි ලැයිස්තුව |  |
| booking | වෙන් කිරීම |  |
| coordinator | සම්බන්ධීකාරක | A FixIT admin who follows a large job. |
| suspend (an account) | අත්හිටුවන්න |  |
| category / type of work | සේවා වර්ගය / වැඩ වර්ගය |  |
| audit log | විගණන සටහන | What admins have done. |
| Log in | ඇතුළු වන්න | Polite imperative, used for every call to action. |
| Post a Job | වැඩක් පළ කරන්න |  |
| LKR amounts | රු. 15,000 | Formatted by Intl for si-LK; English shows LKR 15,000. |
| dates and times | 2026 දෙසැ 24 · 14.05 | Written by src/i18n/format.ts, since Chrome has no Sinhala date data (24-hour clock); English uses Intl with en-LK. |

## meta

| Key | English | Sinhala |
| --- | --- | --- |
| `meta.siteTitle` | FixIT – Trusted home & business maintenance professionals | FixIT – නිවාස සහ ව්‍යාපාර නඩත්තුවට විශ්වාසවන්ත වෘත්තිකයන් |
| `meta.siteDescription` | Find trusted professionals for home and business maintenance in Sri Lanka. Post a job, compare quotations and choose the right expert with confidence. | ශ්‍රී ලංකාවේ නිවාස සහ ව්‍යාපාර නඩත්තුව සඳහා විශ්වාසවන්ත වෘත්තිකයන් සොයා ගන්න. වැඩක් පළ කර, මිල ගණන් සසඳා, සුදුසුම විශේෂඥයා විශ්වාසයෙන් තෝරා ගන්න. |
| `meta.tagline` | Your space. In trusted hands. | ඔබේ ඉඩ, විශ්වාසවන්ත අතක. |

## common

| Key | English | Sinhala |
| --- | --- | --- |
| `common.skipToContent` | Skip to main content | ප්‍රධාන අන්තර්ගතයට යන්න |
| `common.tryAgain` | Try again | නැවත උත්සාහ කරන්න |
| `common.cancel` | Cancel | අවලංගු කරන්න |
| `common.back` | Back | ආපසු |
| `common.next` | Next | ඊළඟ |
| `common.close` | Close | වසන්න |
| `common.optional` | (optional) | (අවශ්‍ය නම්) |
| `common.loading` | Loading… | පූරණය වෙමින්… |
| `common.saving` | Saving… | සුරකිමින්… |
| `common.remove` | Remove {name} | {name} ඉවත් කරන්න |
| `common.previous` | Previous | පෙර |
| `common.pageOf` | Page {page} of {total} | පිටුව {page} / {total} |
| `common.createAccount` | Create an account | ගිණුමක් සාදන්න |
| `common.showMore` | Show more | තවත් පෙන්වන්න |
| `common.choose` | Choose… | තෝරන්න… |
| `common.any` | Any | ඕනෑම |
| `common.continue` | Continue | ඉදිරියට |
| `common.saveChanges` | Save changes | වෙනස්කම් සුරකින්න |
| `common.search` | Search | සොයන්න |
| `common.logOut` | Log out | ඉවත් වන්න |
| `common.lkr` | LKR | රු. |
| `common.removeFile` | Remove {name} | {name} ඉවත් කරන්න |
| `common.uploading` | Uploading… | උඩුගත කරමින්… |

## language

| Key | English | Sinhala |
| --- | --- | --- |
| `language.label` | Language | භාෂාව |
| `language.en` | EN | EN |
| `language.si` | සිං | සිං |
| `language.enName` | English | English |
| `language.siName` | සිංහල | සිංහල |

## nav

| Key | English | Sinhala |
| --- | --- | --- |
| `nav.home` | Home | මුල් පිටුව |
| `nav.services` | Services | සේවා |
| `nav.howItWorks` | How It Works | ක්‍රියාවලිය |
| `nav.about` | About Us | අප ගැන |
| `nav.contact` | Contact | අමතන්න |
| `nav.mainLabel` | Main | ප්‍රධාන |
| `nav.mobileLabel` | Mobile | ජංගම |
| `nav.messages` | Messages | පණිවිඩ |
| `nav.notifications` | Notifications | දැනුම්දීම් |
| `nav.unreadLabel` | {label}: {count} unread | {label}: නොකියවූ {count} |
| `nav.unread` | unread | නොකියවූ |
| `nav.myProfile` | My profile | මගේ පැතිකඩ |
| `nav.logIn` | Log in | ඇතුළු වන්න |
| `nav.postJob` | Post a Job | වැඩක් පළ කරන්න |
| `nav.openMenu` | Open menu | මෙනුව විවෘත කරන්න |
| `nav.closeMenu` | Close menu | මෙනුව වසන්න |
| `nav.homeLink` | FixIT home | FixIT මුල් පිටුව |

## footer

| Key | English | Sinhala |
| --- | --- | --- |
| `footer.ctaTitle` | Need something fixed? | යමක් අලුත්වැඩියා කළ යුතුද? |
| `footer.ctaText` | Post your job for free and receive quotations from trusted professionals near you. | ඔබේ වැඩය නොමිලේ පළ කර, ඔබ අසල විශ්වාසවන්ත වෘත්තිකයන්ගෙන් මිල ගණන් ලබා ගන්න. |
| `footer.becomeProvider` | Become a Provider | සේවා සපයන්නෙකු වන්න |
| `footer.blurb` | Good work starts with the right connection. Trusted home and business professionals, closer to you. | හොඳ වැඩක් ඇරඹෙන්නේ නිවැරදි සම්බන්ධතාවයකින්. නිවාස සහ ව්‍යාපාර සඳහා විශ්වාසවන්ත වෘත්තිකයන්, ඔබට වඩාත් ළඟින්. |
| `footer.madeFor` | Made for Sri Lanka | ශ්‍රී ලංකාව වෙනුවෙන්ම |
| `footer.navLabel` | Footer | පාදකය |
| `footer.groups.explore` | Explore | ගවේෂණය |
| `footer.groups.popular` | Popular services | ජනප්‍රිය සේවා |
| `footer.groups.customers` | For customers | පාරිභෝගිකයන්ට |
| `footer.groups.pros` | For professionals | වෘත්තිකයන්ට |
| `footer.links.ourServices` | Our services | අපගේ සේවා |
| `footer.links.howItWorks` | How it works | ක්‍රියාවලිය |
| `footer.links.aboutFixit` | About FixIT | FixIT ගැන |
| `footer.links.contactUs` | Contact us | අප අමතන්න |
| `footer.links.allServices` | All services | සියලු සේවා |
| `footer.links.postJob` | Post a job | වැඩක් පළ කරන්න |
| `footer.links.myJobs` | My jobs | මගේ වැඩ |
| `footer.links.createAccount` | Create an account | ගිණුමක් සාදන්න |
| `footer.links.logIn` | Log in | ඇතුළු වන්න |
| `footer.links.becomeProvider` | Become a provider | සේවා සපයන්නෙකු වන්න |
| `footer.links.findJobs` | Find jobs | වැඩ සොයන්න |
| `footer.links.providerDashboard` | Provider dashboard | සපයන්නාගේ පුවරුව |
| `footer.rights` | All rights reserved. | සියලු හිමිකම් ඇවිරිණි. |
| `footer.privacy` | Privacy Policy | රහස්‍යතා ප්‍රතිපත්තිය |
| `footer.terms` | Terms of Service | සේවා කොන්දේසි |
| `footer.backToTop` | Back to top | ඉහළට යන්න |

## notFound

| Key | English | Sinhala |
| --- | --- | --- |
| `notFound.title` | Page not found | පිටුව හමු නොවීය |
| `notFound.text` | We couldn't find the page you were looking for. | ඔබ සොයන පිටුව අපට සොයා ගත නොහැකි විය. |
| `notFound.home` | Go to the home page | මුල් පිටුවට යන්න |

## errorPage

| Key | English | Sinhala |
| --- | --- | --- |
| `errorPage.title` | Something went wrong | යමක් වැරදී ඇත |
| `errorPage.text` | Please try again. If the problem continues, come back a little later. | කරුණාකර නැවත උත්සාහ කරන්න. ගැටලුව දිගටම පවතී නම්, ටික වේලාවකින් නැවත පැමිණෙන්න. |

## places

| Key | English | Sinhala |
| --- | --- | --- |
| `places.provinces.Western` | Western | බස්නාහිර |
| `places.provinces.Central` | Central | මධ්‍යම |
| `places.provinces.Southern` | Southern | දකුණු |
| `places.provinces.Northern` | Northern | උතුරු |
| `places.provinces.Eastern` | Eastern | නැගෙනහිර |
| `places.provinces.North Western` | North Western | වයඹ |
| `places.provinces.North Central` | North Central | උතුරු මැද |
| `places.provinces.Uva` | Uva | ඌව |
| `places.provinces.Sabaragamuwa` | Sabaragamuwa | සබරගමුව |
| `places.districts.Colombo` | Colombo | කොළඹ |
| `places.districts.Gampaha` | Gampaha | ගම්පහ |
| `places.districts.Kalutara` | Kalutara | කළුතර |
| `places.districts.Kandy` | Kandy | මහනුවර |
| `places.districts.Matale` | Matale | මාතලේ |
| `places.districts.Nuwara Eliya` | Nuwara Eliya | නුවරඑළිය |
| `places.districts.Galle` | Galle | ගාල්ල |
| `places.districts.Hambantota` | Hambantota | හම්බන්තොට |
| `places.districts.Matara` | Matara | මාතර |
| `places.districts.Jaffna` | Jaffna | යාපනය |
| `places.districts.Kilinochchi` | Kilinochchi | කිලිනොච්චිය |
| `places.districts.Mannar` | Mannar | මන්නාරම |
| `places.districts.Mullaitivu` | Mullaitivu | මුලතිව් |
| `places.districts.Vavuniya` | Vavuniya | වවුනියාව |
| `places.districts.Ampara` | Ampara | අම්පාර |
| `places.districts.Batticaloa` | Batticaloa | මඩකලපුව |
| `places.districts.Trincomalee` | Trincomalee | ත්‍රිකුණාමලය |
| `places.districts.Kurunegala` | Kurunegala | කුරුණෑගල |
| `places.districts.Puttalam` | Puttalam | පුත්තලම |
| `places.districts.Anuradhapura` | Anuradhapura | අනුරාධපුරය |
| `places.districts.Polonnaruwa` | Polonnaruwa | පොළොන්නරුව |
| `places.districts.Badulla` | Badulla | බදුල්ල |
| `places.districts.Monaragala` | Monaragala | මොණරාගල |
| `places.districts.Kegalle` | Kegalle | කෑගල්ල |
| `places.districts.Ratnapura` | Ratnapura | රත්නපුරය |
| `places.province` | {name} Province | {name} පළාත |

## workFields

| Key | English | Sinhala |
| --- | --- | --- |
| `workFields.construction` | Civil & construction works | සිවිල් සහ ඉදිකිරීම් වැඩ |
| `workFields.electrical` | Electrical works | විදුලි වැඩ |
| `workFields.plumbing` | Plumbing & sanitary works | ජලනල සහ සනීපාරක්ෂක වැඩ |
| `workFields.air-conditioning` | HVAC & refrigeration works | වායුසමීකරණ සහ ශීතකරණ වැඩ |
| `workFields.carpentry` | Carpentry & wood works | වඩු සහ දැව වැඩ |
| `workFields.painting` | Painting & finishing works | තීන්ත ආලේපන සහ නිමාව |
| `workFields.cleaning` | Cleaning & janitorial services | පිරිසිදු කිරීමේ සේවා |
| `workFields.landscaping` | Landscaping & gardening works | භූ අලංකරණ සහ උද්‍යාන වැඩ |
| `workFields.security` | Security & surveillance systems | ආරක්ෂක සහ CCTV පද්ධති |
| `workFields.metal-fabrication` | Aluminium, steel & fabrication | ඇලුමිනියම්, වානේ සහ වෑල්ඩින් |
| `workFields.it-networking` | IT & networking | IT සහ ජාලකරණය |
| `workFields.property-management` | Building & property management | ගොඩනැගිලි සහ දේපළ කළමනාකරණය |
| `workFields.interior-design` | Interior design & fit-out | අභ්‍යන්තර නිර්මාණ සහ සැරසිලි |
| `workFields.consultancy` | Professional & consultancy services | වෘත්තීය සහ උපදේශන සේවා |

## serviceCatalog

| Key | English | Sinhala |
| --- | --- | --- |
| `serviceCatalog.plumbing.name` | Plumbing | ජලනල කටයුතු |
| `serviceCatalog.plumbing.description` | Leaks, pipes, taps, tanks and everything water. | කාන්දු, නල, කරාම, ටැංකි සහ ජලයට අදාළ සියල්ල. |
| `serviceCatalog.plumbing.jobs[0]` | Leaking taps | කාන්දුවන කරාම |
| `serviceCatalog.plumbing.jobs[1]` | Pipe repairs | නල අලුත්වැඩියා |
| `serviceCatalog.plumbing.jobs[2]` | Water tanks | ජල ටැංකි |
| `serviceCatalog.plumbing.jobs[3]` | Bathroom fittings | නාන කාමර උපාංග |
| `serviceCatalog.plumbing.keywords[0]` | plumber | ජලනල |
| `serviceCatalog.plumbing.keywords[1]` | leak | කාන්දු |
| `serviceCatalog.plumbing.keywords[2]` | drain | නළ |
| `serviceCatalog.plumbing.keywords[3]` | toilet | වැසිකිළි |
| `serviceCatalog.plumbing.keywords[4]` | pump | පොම්ප |
| `serviceCatalog.plumbing.keywords[5]` | water | වතුර |
| `serviceCatalog.electrical.name` | Electrical | විදුලි කටයුතු |
| `serviceCatalog.electrical.description` | Wiring, sockets, lighting and safe, reliable power. | රැහැන්, සොකට්, ආලෝකකරණය සහ ආරක්ෂිත විදුලිය. |
| `serviceCatalog.electrical.jobs[0]` | Wiring | විදුලි රැහැන් |
| `serviceCatalog.electrical.jobs[1]` | Sockets & switches | සොකට් සහ ස්විච |
| `serviceCatalog.electrical.jobs[2]` | Lighting | ආලෝකකරණය |
| `serviceCatalog.electrical.jobs[3]` | Breaker faults | බ්‍රේකර් දෝෂ |
| `serviceCatalog.electrical.keywords[0]` | electrician | විදුලි |
| `serviceCatalog.electrical.keywords[1]` | power | විදුලිකරු |
| `serviceCatalog.electrical.keywords[2]` | fan | බල්බ |
| `serviceCatalog.electrical.keywords[3]` | light | පංකා |
| `serviceCatalog.electrical.keywords[4]` | solar | සූර්‍ය |
| `serviceCatalog.electrical.keywords[5]` | generator | ජෙනරේටර් |
| `serviceCatalog.air-conditioning.name` | Air Conditioning | වායුසමීකරණ |
| `serviceCatalog.air-conditioning.description` | Installation, servicing and repairs to keep you cool. | ඔබව සිසිල්ව තබන ස්ථාපනය, සේවාව සහ අලුත්වැඩියා. |
| `serviceCatalog.air-conditioning.jobs[0]` | AC service | AC සේවාව |
| `serviceCatalog.air-conditioning.jobs[1]` | Installation | ස්ථාපනය |
| `serviceCatalog.air-conditioning.jobs[2]` | Gas refill | ගෑස් පිරවීම |
| `serviceCatalog.air-conditioning.jobs[3]` | Repairs | අලුත්වැඩියා |
| `serviceCatalog.air-conditioning.keywords[0]` | ac | ඒසී |
| `serviceCatalog.air-conditioning.keywords[1]` | a/c | වායුසමීකරණ |
| `serviceCatalog.air-conditioning.keywords[2]` | aircon | සිසිල් |
| `serviceCatalog.air-conditioning.keywords[3]` | cooling | ගෑස් |
| `serviceCatalog.air-conditioning.keywords[4]` | hvac | ශීතකරණ |
| `serviceCatalog.painting.name` | Painting | තීන්ත ආලේපනය |
| `serviceCatalog.painting.description` | A fresh finish for walls, ceilings and exteriors. | බිත්ති, සිවිලිම් සහ පිටත සඳහා නැවුම් නිමාවක්. |
| `serviceCatalog.painting.jobs[0]` | Interior walls | ඇතුළත බිත්ති |
| `serviceCatalog.painting.jobs[1]` | Exteriors | පිටත බිත්ති |
| `serviceCatalog.painting.jobs[2]` | Waterproofing | ජල ආරක්ෂණය |
| `serviceCatalog.painting.jobs[3]` | Wood polish | ලී ඔප දැමීම |
| `serviceCatalog.painting.keywords[0]` | painter | පින්තාරු |
| `serviceCatalog.painting.keywords[1]` | paint | තීන්ත |
| `serviceCatalog.painting.keywords[2]` | colour | පාට |
| `serviceCatalog.painting.keywords[3]` | color | තෙතමනය |
| `serviceCatalog.painting.keywords[4]` | damp | බිත්ති |
| `serviceCatalog.carpentry.name` | Carpentry | වඩු වැඩ |
| `serviceCatalog.carpentry.description` | Doors, cabinets, shelving and furniture built to last. | කල් පවතින දොර, කබඩ්, රාක්ක සහ ගෘහ භාණ්ඩ. |
| `serviceCatalog.carpentry.jobs[0]` | Doors & windows | දොර සහ ජනෙල් |
| `serviceCatalog.carpentry.jobs[1]` | Kitchen cabinets | මුළුතැන්ගෙයි කබඩ් |
| `serviceCatalog.carpentry.jobs[2]` | Furniture repair | ගෘහ භාණ්ඩ අලුත්වැඩියා |
| `serviceCatalog.carpentry.jobs[3]` | Shelving | රාක්ක |
| `serviceCatalog.carpentry.keywords[0]` | carpenter | වඩුවා |
| `serviceCatalog.carpentry.keywords[1]` | wood | ලී |
| `serviceCatalog.carpentry.keywords[2]` | wardrobe | අල්මාරි |
| `serviceCatalog.carpentry.keywords[3]` | pantry | වේයන් |
| `serviceCatalog.carpentry.keywords[4]` | termite | දොර |
| `serviceCatalog.cleaning.name` | Cleaning | පිරිසිදු කිරීම |
| `serviceCatalog.cleaning.description` | Deep cleans for homes, offices and move-ins. | නිවාස, කාර්‍යාල සහ නව පදිංචිය සඳහා ගැඹුරු පිරිසිදු කිරීම. |
| `serviceCatalog.cleaning.jobs[0]` | Deep cleaning | ගැඹුරු පිරිසිදු කිරීම |
| `serviceCatalog.cleaning.jobs[1]` | Move-in / move-out | පදිංචියට පෙර / පසු |
| `serviceCatalog.cleaning.jobs[2]` | Offices | කාර්‍යාල |
| `serviceCatalog.cleaning.jobs[3]` | Sofas & carpets | සෝෆා සහ කාපට් |
| `serviceCatalog.cleaning.keywords[0]` | cleaner | පිරිසිදු |
| `serviceCatalog.cleaning.keywords[1]` | clean | සේදීම |
| `serviceCatalog.cleaning.keywords[2]` | housekeeping | ගෘහ සේවා |
| `serviceCatalog.cleaning.keywords[3]` | sanitise | කාපට් |
| `serviceCatalog.cleaning.keywords[4]` | sanitize | සෝෆා |
| `serviceCatalog.construction.name` | Construction & Masonry | ඉදිකිරීම් සහ පෙදරේරු |
| `serviceCatalog.construction.description` | Extensions, walls, tiling and renovation work. | දිගු කිරීම්, බිත්ති, ටයිල් සහ ප්‍රතිසංස්කරණ වැඩ. |
| `serviceCatalog.construction.jobs[0]` | Tiling | ටයිල් ඇල්ලීම |
| `serviceCatalog.construction.jobs[1]` | Wall repairs | බිත්ති අලුත්වැඩියා |
| `serviceCatalog.construction.jobs[2]` | Extensions | දිගු කිරීම් |
| `serviceCatalog.construction.jobs[3]` | Renovations | ප්‍රතිසංස්කරණ |
| `serviceCatalog.construction.keywords[0]` | mason | මේසන් |
| `serviceCatalog.construction.keywords[1]` | builder | ටයිල් |
| `serviceCatalog.construction.keywords[2]` | tiles | සිමෙන්ති |
| `serviceCatalog.construction.keywords[3]` | cement | බදාම |
| `serviceCatalog.construction.keywords[4]` | plaster | කොන්ක්‍රීට් |
| `serviceCatalog.construction.keywords[5]` | concrete | වහල |
| `serviceCatalog.construction.keywords[6]` | roof | ඉදිකිරීම් |
| `serviceCatalog.appliance-repair.name` | Appliance Repair | උපකරණ අලුත්වැඩියා |
| `serviceCatalog.appliance-repair.description` | Fridges, washing machines and other home appliances. | ශීතකරණ, රෙදි සෝදන යන්ත්‍ර සහ වෙනත් ගෘහ උපකරණ. |
| `serviceCatalog.appliance-repair.jobs[0]` | Fridges | ශීතකරණ |
| `serviceCatalog.appliance-repair.jobs[1]` | Washing machines | රෙදි සෝදන යන්ත්‍ර |
| `serviceCatalog.appliance-repair.jobs[2]` | Microwaves | මයික්‍රෝවේව් |
| `serviceCatalog.appliance-repair.jobs[3]` | Water heaters | ජල තාපක |
| `serviceCatalog.appliance-repair.keywords[0]` | technician | කාර්මික |
| `serviceCatalog.appliance-repair.keywords[1]` | refrigerator | ෆ්‍රිජ් |
| `serviceCatalog.appliance-repair.keywords[2]` | oven | උදුන |
| `serviceCatalog.appliance-repair.keywords[3]` | tv | ටීවී |
| `serviceCatalog.appliance-repair.keywords[4]` | geyser | හීටර් |

## faq

| Key | English | Sinhala |
| --- | --- | --- |
| `faq[0].question` | Is it free to post a job? | වැඩක් පළ කිරීම නොමිලේද? |
| `faq[0].answer` | Yes. Posting a job on FixIT is free, and you're never obliged to accept any of the quotations you receive. | ඔව්. FixIT හි වැඩක් පළ කිරීම නොමිලේ වන අතර, ඔබට ලැබෙන කිසිදු මිල ගණනක් පිළිගැනීමට ඔබ බැඳී නැත. |
| `faq[1].question` | How do I choose the right professional? | නිවැරදි වෘත්තිකයා තෝරා ගන්නේ කෙසේද? |
| `faq[1].answer` | Compare the quotations you receive side by side. Each professional's profile shows their experience, past work and verification status, so you can choose on more than just price. | ඔබට ලැබෙන මිල ගණන් එකිනෙක සසඳා බලන්න. සෑම වෘත්තිකයෙකුගේම පැතිකඩෙහි අත්දැකීම්, පෙර කළ වැඩ සහ තහවුරු කිරීමේ තත්ත්වය පෙන්වන බැවින්, මිලට අමතරව තවත් කරුණු සලකා තෝරා ගත හැක. |
| `faq[2].question` | When are my address and phone number shared? | මගේ ලිපිනය සහ දුරකථන අංකය බෙදා ගන්නේ කවදාද? |
| `faq[2].answer` | Only after you and the professional have both confirmed the job. Until then, your exact address and contact details stay private. | ඔබ සහ වෘත්තිකයා යන දෙදෙනාම වැඩය තහවුරු කළ පසුව පමණි. එතෙක් ඔබේ නිශ්චිත ලිපිනය සහ සම්බන්ධතා විස්තර පෞද්ගලිකව පවතී. |
| `faq[3].question` | What if I'm not happy with the work? | වැඩය ගැන මා සෑහීමකට පත් නොවුණොත්? |
| `faq[3].answer` | You can inspect the completed work and request corrections before giving your approval. If you still can't agree, our dispute process helps both sides reach a fair outcome. | අනුමැතිය දීමට පෙර නිම කළ වැඩය පරීක්ෂා කර නිවැරදි කිරීම් ඉල්ලිය හැක. එසේ වුවත් එකඟ විය නොහැකි නම්, අපගේ පැමිණිලි විසඳීමේ ක්‍රියාවලිය දෙපාර්ශවයටම සාධාරණ විසඳුමකට එළඹීමට උදව් කරයි. |
| `faq[4].question` | Can I join as a professional without certificates? | සහතික නොමැතිව වෘත්තිකයෙකු ලෙස එක් විය හැකිද? |
| `faq[4].answer` | Yes. You can create a profile and start sending quotations based on your experience. Submitting your documents for review earns you a Verified badge, which helps customers choose you with confidence. | ඔව්. ඔබේ අත්දැකීම් මත පැතිකඩක් සාදා මිල ගණන් යැවීම ආරම්භ කළ හැක. ඔබේ ලේඛන සමාලෝචනයට යොමු කළ විට 'තහවුරු කළ' ලාංඡනය ලැබෙන අතර, එය පාරිභෝගිකයන්ට ඔබව විශ්වාසයෙන් තෝරා ගැනීමට උපකාරී වේ. |

## home

| Key | English | Sinhala |
| --- | --- | --- |
| `home.hero.title` | Your Space Deserves the | ඔබේ ඉඩට සුදුසුම |
| `home.hero.titleAccent` | Right Professional. | වෘත්තිකයා මෙතැනින්. |
| `home.hero.text` | Find trusted professionals for your home and business maintenance. Post a job, compare quotations and choose the right expert with confidence. | ඔබේ නිවසේ සහ ව්‍යාපාරයේ නඩත්තු කටයුතු සඳහා විශ්වාසවන්ත වෘත්තිකයන් සොයා ගන්න. වැඩක් පළ කර, මිල ගණන් සසඳා, සුදුසුම විශේෂඥයා විශ්වාසයෙන් තෝරා ගන්න. |
| `home.hero.connecting` | Connecting Sri Lankan customers with skilled professionals. | ශ්‍රී ලාංකික පාරිභෝගිකයන් දක්ෂ වෘත්තිකයන් සමඟ සම්බන්ධ කරමු. |
| `home.hero.trustTitle` | Real skills. Reliable professionals. | සැබෑ දක්ෂතා. විශ්වාසදායී වෘත්තිකයන්. |
| `home.hero.trustText` | Care for every corner of your space. | ඔබේ ඉඩේ සෑම කොනකටම රැකවරණය. |
| `home.trust.label` | Why use FixIT | FixIT භාවිතා කළ යුත්තේ ඇයි |
| `home.trust.points[0].title` | Verified professionals | තහවුරු කළ වෘත්තිකයන් |
| `home.trust.points[0].description` | Confidence in who you choose | ඔබ තෝරන අය ගැන විශ්වාසය |
| `home.trust.points[1].title` | Private quotations | පෞද්ගලික මිල ගණන් |
| `home.trust.points[1].description` | Your offers, just for you | ඔබට පමණක් වූ මිල ඉදිරිපත් කිරීම් |
| `home.trust.points[2].title` | Free job posting | නොමිලේ වැඩ පළ කිරීම |
| `home.trust.points[2].description` | No cost to get started | ආරම්භ කිරීමට කිසිදු වියදමක් නැත |
| `home.trust.points[3].title` | You're in control | තීරණය ඔබ අතේ |
| `home.trust.points[3].description` | Pick the right fit for your job | ඔබේ වැඩයට ගැළපෙන අය තෝරන්න |
| `home.services.eyebrow` | Expert help for everyday life | එදිනෙදා ජීවිතයට විශේෂඥ උදව් |
| `home.services.title` | What can we help you with? | අපට ඔබට උදව් කළ හැක්කේ කුමකටද? |
| `home.services.description` | From small fixes to bigger projects, find the right skills for your space. | කුඩා අලුත්වැඩියාවල සිට විශාල ව්‍යාපෘති දක්වා, ඔබේ ඉඩට ගැළපෙන දක්ෂතා සොයා ගන්න. |
| `home.services.exploreAll` | Explore all services | සියලු සේවා බලන්න |
| `home.services.notSee` | Don't see what you need? | ඔබට අවශ්‍ය දේ මෙහි නැද්ද? |
| `home.services.postJobLink` | Post a job | වැඩක් පළ කර |
| `home.services.inYourWords` | and describe it in your own words. | ඔබේම වචනවලින් විස්තර කරන්න. |
| `home.how.eyebrow` | A simpler way to get things done | වැඩ කරගන්න වඩාත් සරල ක්‍රමයක් |
| `home.how.title` | From “needs fixing” to “all done”. | “හදන්න ඕනෑ” සිට “සියල්ල හරි” දක්වා. |
| `home.how.description` | Four simple steps. The right professional. One less thing to worry about. | සරල පියවර හතරක්. නිවැරදි වෘත්තිකයා. ඔබට එක් කරදරයක් අඩුයි. |
| `home.how.steps[0].title` | Post your job | ඔබේ වැඩය පළ කරන්න |
| `home.how.steps[0].description` | Tell us what you need, where you are and when you need it. | ඔබට අවශ්‍ය දේ, ඔබ සිටින තැන සහ අවශ්‍ය කාලය අපට කියන්න. |
| `home.how.steps[1].title` | Receive quotations | මිල ගණන් ලබා ගන්න |
| `home.how.steps[1].description` | Skilled professionals send you their private offers. | දක්ෂ වෘත්තිකයන් ඔවුන්ගේ පෞද්ගලික මිල ගණන් ඔබට එවයි. |
| `home.how.steps[2].title` | Compare & choose | සසඳා තෝරන්න |
| `home.how.steps[2].description` | Review experience, profiles and prices. The choice is yours. | අත්දැකීම්, පැතිකඩ සහ මිල බලන්න. තේරීම ඔබේයි. |
| `home.how.steps[3].title` | Get it done | වැඩය නිම කරගන්න |
| `home.how.steps[3].description` | Confirm the details together and bring your project to life. | විස්තර එක්ව තහවුරු කර ඔබේ ව්‍යාපෘතිය සාර්ථක කරගන්න. |
| `home.how.cta` | Post your job for free | ඔබේ වැඩය නොමිලේ පළ කරන්න |
| `home.how.quick` | It only takes a couple of minutes. | ගත වන්නේ මිනිත්තු කිහිපයක් පමණි. |
| `home.why.eyebrow` | The FixIT difference | FixIT හි වෙනස |
| `home.why.title` | Good work begins with trust. | හොඳ වැඩක් ඇරඹෙන්නේ විශ්වාසයෙනි. |
| `home.why.description` | Every part of FixIT is designed to keep you safe, informed and in control, from the first quotation to the final approval. | පළමු මිල ගණනේ සිට අවසාන අනුමැතිය දක්වා, ඔබව ආරක්ෂිතව, දැනුවත්ව සහ පාලනය ඔබ අතේ තබා ගැනීමට FixIT හි සෑම කොටසක්ම නිර්මාණය කර ඇත. |
| `home.why.getStarted` | Get started | ආරම්භ කරන්න |
| `home.why.features[0].title` | Professionals you can trust | විශ්වාස කළ හැකි වෘත්තිකයන් |
| `home.why.features[0].description` | Verified badges make it clear who has passed our document review. | අපගේ ලේඛන සමාලෝචනය සමත් වූයේ කවුදැයි 'තහවුරු කළ' ලාංඡනය පැහැදිලිව පෙන්වයි. |
| `home.why.features[1].title` | Your privacy comes first | ඔබේ පෞද්ගලිකත්වය මුලින්ම |
| `home.why.features[1].description` | Your exact address and contact details stay private until you both confirm. | ඔබ දෙදෙනාම තහවුරු කරන තුරු ඔබේ නිශ්චිත ලිපිනය සහ සම්බන්ධතා විස්තර පෞද්ගලිකව පවතී. |
| `home.why.features[2].title` | Choose with confidence | විශ්වාසයෙන් තෝරන්න |
| `home.why.features[2].description` | Compare private proposals, not just prices, and find the right person for you. | මිල පමණක් නොව පෞද්ගලික යෝජනා ද සසඳා ඔබට ගැළපෙන කෙනා සොයා ගන්න. |
| `home.why.features[3].title` | Stay connected | සම්බන්ධව සිටින්න |
| `home.why.features[3].description` | Clear arrangements and a shared understanding, from start to finish. | මුල සිට අග දක්වා පැහැදිලි සැලසුම් සහ පොදු අවබෝධයක්. |
| `home.why.features[4].title` | Your approval matters | ඔබේ අනුමැතිය වැදගත් |
| `home.why.features[4].description` | Inspect completed work and request corrections before giving approval. | අනුමැතිය දීමට පෙර නිම කළ වැඩය පරීක්ෂා කර නිවැරදි කිරීම් ඉල්ලන්න. |
| `home.why.features[5].title` | Support when it matters | අවශ්‍ය විට සහාය |
| `home.why.features[5].description` | A clear dispute process to help both customers and professionals. | පාරිභෝගිකයන්ට සහ වෘත්තිකයන්ට යන දෙපිරිසටම උදව් වන පැහැදිලි පැමිණිලි ක්‍රියාවලියක්. |
| `home.provider.badge` | For skilled professionals | දක්ෂ වෘත්තිකයන් සඳහා |
| `home.provider.title` | Your skills. Your business. More possibilities. | ඔබේ දක්ෂතා. ඔබේ ව්‍යාපාරය. තවත් අවස්ථා. |
| `home.provider.text` | Connect with customers, showcase your work and build a reputation that opens doors. | පාරිභෝගිකයන් හා සම්බන්ධ වී, ඔබේ වැඩ පෙන්වා, නව දොරටු විවර කරන කීර්තියක් ගොඩනඟා ගන්න. |
| `home.provider.perks[0]` | Find jobs near you | ඔබ අසල වැඩ සොයන්න |
| `home.provider.perks[1]` | Quote on your own terms | ඔබේම කොන්දේසි මත මිල දෙන්න |
| `home.provider.perks[2]` | Showcase your work | ඔබේ වැඩ පෙන්වන්න |
| `home.faq.eyebrow` | A few things you might be wondering | ඔබට ඇති විය හැකි ප්‍රශ්න කිහිපයක් |
| `home.faq.title` | Your questions, answered. | ඔබේ ප්‍රශ්නවලට පිළිතුරු. |
| `home.faq.description` | Quick answers about posting jobs, choosing professionals and keeping your details safe. | වැඩ පළ කිරීම, වෘත්තිකයන් තෝරා ගැනීම සහ ඔබේ විස්තර ආරක්ෂා කිරීම ගැන ඉක්මන් පිළිතුරු. |
| `home.faq.stillTitle` | Still have questions? | තවත් ප්‍රශ්න තිබේද? |
| `home.faq.stillText` | Our team is happy to help with anything you need. | ඔබට අවශ්‍ය ඕනෑම දෙයකට උදව් කිරීමට අපගේ කණ්ඩායම සූදානම්. |

## servicesPage

| Key | English | Sinhala |
| --- | --- | --- |
| `servicesPage.metaTitle` | Services | සේවා |
| `servicesPage.metaDescription` | Browse trusted professionals for plumbing, electrical, air conditioning, painting, carpentry, cleaning, construction and appliance repair in Sri Lanka. | ශ්‍රී ලංකාවේ ජලනල, විදුලි, වායුසමීකරණ, තීන්ත ආලේපන, වඩු, පිරිසිදු කිරීම, ඉදිකිරීම් සහ උපකරණ අලුත්වැඩියා සඳහා විශ්වාසවන්ත වෘත්තිකයන් සොයන්න. |
| `servicesPage.eyebrow` | The right skills, closer to home | නිවැරදි දක්ෂතා, නිවසට වඩාත් ළඟින් |
| `servicesPage.title` | Expert help for | සෑම ඉඩකටම |
| `servicesPage.titleAccent` | every space. | විශේෂඥ උදව්. |
| `servicesPage.intro` | From an everyday repair to your next big project. Pick a service, post your job and compare quotations from trusted professionals. | එදිනෙදා අලුත්වැඩියාවක සිට ඔබේ ඊළඟ විශාල ව්‍යාපෘතිය දක්වා. සේවාවක් තෝරා, වැඩය පළ කර, විශ්වාසවන්ත වෘත්තිකයන්ගේ මිල ගණන් සසඳන්න. |
| `servicesPage.notSureTitle` | Not sure which service fits your job? | ඔබේ වැඩයට ගැළපෙන සේවාව කුමක්දැයි නොදන්නවාද? |
| `servicesPage.notSureText` | Describe it in your own words. Professionals who can help will send you quotations to compare. | ඔබේම වචනවලින් විස්තර කරන්න. උදව් කළ හැකි වෘත්තිකයන් සැසඳීමට මිල ගණන් එවනු ඇත. |
| `servicesPage.describe` | Describe your job | වැඩය විස්තර කරන්න |
| `servicesPage.howItWorks` | How it works | ක්‍රියාවලිය |
| `servicesPage.searchLabel` | Search services | සේවා සොයන්න |
| `servicesPage.placeholder` | What needs fixing? | අලුත්වැඩියා කළ යුත්තේ කුමක්ද? |
| `servicesPage.clearSearch` | Clear search | සෙවීම මකන්න |
| `servicesPage.popular` | Popular: | ජනප්‍රිය: |
| `servicesPage.popularSearches[0]` | Leaking taps | කාන්දුවන කරාම |
| `servicesPage.popularSearches[1]` | AC service | AC සේවාව |
| `servicesPage.popularSearches[2]` | Wiring | විදුලි රැහැන් |
| `servicesPage.popularSearches[3]` | Deep cleaning | ගැඹුරු පිරිසිදු කිරීම |
| `servicesPage.matches.one` | {count} service matches “{query}” | “{query}” සඳහා සේවා {count}ක් |
| `servicesPage.matches.other` | {count} services match “{query}” | “{query}” සඳහා සේවා {count}ක් |
| `servicesPage.total.one` | {count} service | සේවා {count}ක් |
| `servicesPage.total.other` | {count} services | සේවා {count}ක් |
| `servicesPage.noMatch` | No service matches “{query}” | “{query}” සඳහා ගැළපෙන සේවාවක් නැත |
| `servicesPage.noMatchText` | Describe the job in your own words and the right professionals can still send you quotations. | වැඩය ඔබේම වචනවලින් විස්තර කරන්න; සුදුසු වෘත්තිකයන්ට තවමත් ඔබට මිල ගණන් එවිය හැක. |
| `servicesPage.commonJobs` | Common {service} jobs | {service} සඳහා පොදු වැඩ |
| `servicesPage.findPro` | Find a professional | වෘත්තිකයෙකු සොයන්න |

## auth

| Key | English | Sinhala |
| --- | --- | --- |
| `auth.login.metaTitle` | Log in | ඇතුළු වන්න |
| `auth.login.metaDescription` | Log in to FixIT to manage your jobs, quotations and messages. | ඔබේ වැඩ, මිල ගණන් සහ පණිවිඩ කළමනාකරණය කිරීමට FixIT වෙත ඇතුළු වන්න. |
| `auth.login.asideEyebrow` | Good to see you again | නැවත හමුවීම සතුටක් |
| `auth.login.asideTitle` | Your jobs and messages, all in one place. | ඔබේ වැඩ සහ පණිවිඩ, සියල්ල එකම තැනක. |
| `auth.login.asidePoints[0]` | Pick up where you left off | නැවැත්වූ තැන සිට දිගටම කරගෙන යන්න |
| `auth.login.asidePoints[1]` | Reply to quotations and messages | මිල ගණන්වලට සහ පණිවිඩවලට පිළිතුරු දෙන්න |
| `auth.login.asidePoints[2]` | Keep track of every job | සෑම වැඩක්ම ගැන දැනුවත්ව සිටින්න |
| `auth.login.title` | Welcome back | නැවත සාදරයෙන් පිළිගනිමු |
| `auth.login.intro` | Log in to see your jobs and messages. | ඔබේ වැඩ සහ පණිවිඩ බැලීමට ඇතුළු වන්න. |
| `auth.login.email` | Email address | විද්‍යුත් තැපැල් ලිපිනය |
| `auth.login.password` | Password | මුරපදය |
| `auth.login.incorrect` | Incorrect email or password. Please check them and try again. | විද්‍යුත් තැපැල් ලිපිනය හෝ මුරපදය වැරදියි. කරුණාකර ඒවා පරීක්ෂා කර නැවත උත්සාහ කරන්න. |
| `auth.login.suspended` | This account is suspended. Please contact FixIT. | මෙම ගිණුම අත්හිටුවා ඇත. කරුණාකර FixIT අමතන්න. |
| `auth.login.failed` | We couldn't log you in just now. Please check your connection and try again. | මේ මොහොතේ ඔබව ඇතුළු කරගත නොහැකි විය. කරුණාකර ඔබේ සම්බන්ධතාව පරීක්ෂා කර නැවත උත්සාහ කරන්න. |
| `auth.login.submit` | Log in | ඇතුළු වන්න |
| `auth.login.sending` | Logging in… | ඇතුළු වෙමින්… |
| `auth.login.newHere` | New to FixIT? {link} | FixIT වෙත අලුත්ද? {link} |
| `auth.login.createAccount` | Create a free account | නොමිලේ ගිණුමක් සාදන්න |
| `auth.login.tooMany` | Too many wrong passwords. Please wait 15 minutes and try again, or choose a new password. | වැරදි මුරපද වැඩි වාර ගණනක් යෙදුවා. කරුණාකර විනාඩි 15කින් නැවත උත්සාහ කරන්න, නැතහොත් නව මුරපදයක් තෝරන්න. |
| `auth.login.forgot` | Forgot your password? | මුරපදය අමතකද? |
| `auth.password.show` | Show | පෙන්වන්න |
| `auth.password.hide` | Hide | සඟවන්න |
| `auth.password.showLabel` | Show password | මුරපදය පෙන්වන්න |
| `auth.password.hideLabel` | Hide password | මුරපදය සඟවන්න |
| `auth.emailPlaceholder` | name@example.com | name@example.com |
| `auth.back` | Back to log in | ඇතුළු වීමට ආපසු |
| `auth.forgot.metaTitle` | Forgot your password? | මුරපදය අමතකද? |
| `auth.forgot.metaDescription` | Get a link by email to choose a new password for your FixIT account. | ඔබේ FixIT ගිණුමට නව මුරපදයක් තෝරා ගැනීමට විද්‍යුත් තැපෑලෙන් සබැඳියක් ලබා ගන්න. |
| `auth.forgot.title` | Forgot your password? | මුරපදය අමතකද? |
| `auth.forgot.intro` | Enter the email address you signed up with. We'll send you a link to choose a new password. | ඔබ ලියාපදිංචි වූ විද්‍යුත් තැපැල් ලිපිනය ඇතුළත් කරන්න. නව මුරපදයක් තෝරා ගැනීමට අපි ඔබට සබැඳියක් යවන්නෙමු. |
| `auth.forgot.submit` | Send me a link | මට සබැඳියක් එවන්න |
| `auth.forgot.sending` | Sending… | යවමින්… |
| `auth.forgot.sentTitle` | Check your email | ඔබේ විද්‍යුත් තැපෑල බලන්න |
| `auth.forgot.sentText` | If {email} has a FixIT account, we've sent it a link. The link works for 1 hour. | {email} ලිපිනයට FixIT ගිණුමක් ඇත්නම්, අපි එයට සබැඳියක් යවා ඇත. සබැඳිය පැය 1ක් වලංගුයි. |
| `auth.forgot.sentHint` | Nothing after a few minutes? Look in your spam folder, or check that you typed the right address. | විනාඩි කිහිපයකින් ලැබුණේ නැද්ද? අයාචිත තැපැල් (spam) ෆෝල්ඩරය බලන්න, නැතහොත් ලිපිනය නිවැරදිදැයි පරීක්ෂා කරන්න. |
| `auth.forgot.again` | Try another address | වෙනත් ලිපිනයක් උත්සාහ කරන්න |
| `auth.forgot.tooMany` | You've asked for several links already. Please check your email, or try again in an hour. | ඔබ දැනටමත් සබැඳි කිහිපයක් ඉල්ලා ඇත. ඔබේ විද්‍යුත් තැපෑල බලන්න, නැතහොත් පැයකින් නැවත උත්සාහ කරන්න. |
| `auth.forgot.failed` | We couldn't send the link just now. Please check your connection and try again. | මේ මොහොතේ සබැඳිය යැවිය නොහැකි විය. කරුණාකර ඔබේ සම්බන්ධතාව පරීක්ෂා කර නැවත උත්සාහ කරන්න. |
| `auth.reset.metaTitle` | Choose a new password | නව මුරපදයක් තෝරන්න |
| `auth.reset.title` | Choose a new password | නව මුරපදයක් තෝරන්න |
| `auth.reset.intro` | You'll be logged out on every device, and log in again with the new password. | සියලු උපාංගවලින් ඔබේ ගිණුම ඉවත් වන අතර, නව මුරපදයෙන් නැවත ඇතුළු විය හැක. |
| `auth.reset.password` | New password | නව මුරපදය |
| `auth.reset.hint` | At least {min} characters. | අවම වශයෙන් අකුරු {min}ක්. |
| `auth.reset.submit` | Save my new password | නව මුරපදය සුරකින්න |
| `auth.reset.tooLong` | This password is too long. Please choose a shorter one. | මෙම මුරපදය දිග වැඩියි. කරුණාකර කෙටි එකක් තෝරන්න. |
| `auth.reset.doneTitle` | Your password is changed | ඔබේ මුරපදය වෙනස් කළා |
| `auth.reset.doneText` | You can log in with your new password now. | දැන් ඔබට නව මුරපදයෙන් ඇතුළු විය හැක. |
| `auth.reset.overTitle` | This link doesn't work any more | මෙම සබැඳිය තවදුරටත් වලංගු නැත |
| `auth.reset.overText` | Links work once, for 1 hour. Ask for a new one and we'll send it straight away. | සබැඳියක් පැය 1ක් තුළ එක් වරක් පමණක් භාවිතා කළ හැක. අලුත් එකක් ඉල්ලන්න, අපි එය වහාම යවන්නෙමු. |
| `auth.reset.newLink` | Get a new link | නව සබැඳියක් ලබා ගන්න |
| `auth.reset.tooMany` | Too many tries. Please wait an hour and try again. | උත්සාහ කළ වාර ගණන වැඩියි. කරුණාකර පැයකින් නැවත උත්සාහ කරන්න. |
| `auth.reset.failed` | We couldn't change your password just now. Please check your connection and try again. | මේ මොහොතේ ඔබේ මුරපදය වෙනස් කළ නොහැකි විය. කරුණාකර ඔබේ සම්බන්ධතාව පරීක්ෂා කර නැවත උත්සාහ කරන්න. |
| `auth.verify.metaTitle` | Confirm your email address | ඔබේ විද්‍යුත් තැපැල් ලිපිනය තහවුරු කරන්න |
| `auth.verify.checking` | Confirming your email address… | ඔබේ විද්‍යුත් තැපැල් ලිපිනය තහවුරු කරමින්… |
| `auth.verify.doneTitle` | Your email address is confirmed | ඔබේ විද්‍යුත් තැපැල් ලිපිනය තහවුරු කළා |
| `auth.verify.doneText` | Thank you. You can post jobs and receive quotations now. | ස්තූතියි. දැන් ඔබට වැඩ පළ කර මිල ගණන් ලබා ගත හැක. |
| `auth.verify.postJob` | Post a job | වැඩක් පළ කරන්න |
| `auth.verify.toProfile` | Go to my profile | මගේ පැතිකඩට යන්න |
| `auth.verify.overTitle` | This link doesn't work any more | මෙම සබැඳිය තවදුරටත් වලංගු නැත |
| `auth.verify.overText` | Links work for 2 days, and only the newest one works. Log in, and you can get a new one from your profile. | සබැඳියක් දින 2ක් වලංගු වන අතර, ක්‍රියා කරන්නේ අලුත්ම එක පමණි. ඇතුළු වී ඔබේ පැතිකඩෙන් අලුත් එකක් ලබා ගත හැක. |
| `auth.verify.failedTitle` | We couldn't confirm your address | ඔබේ ලිපිනය තහවුරු කළ නොහැකි විය |
| `auth.verify.failedText` | Please check your connection and try again. | කරුණාකර ඔබේ සම්බන්ධතාව පරීක්ෂා කර නැවත උත්සාහ කරන්න. |
| `auth.confirmCard.title` | Confirm your email address | ඔබේ විද්‍යුත් තැපැල් ලිපිනය තහවුරු කරන්න |
| `auth.confirmCard.text` | We've sent a link to {email}. Open it, and you can post jobs. | අපි {email} වෙත සබැඳියක් යවා ඇත. එය විවෘත කළ පසු ඔබට වැඩ පළ කළ හැක. |
| `auth.confirmCard.hint` | Nothing there? Look in your spam folder, or get a new link. | ලැබුණේ නැද්ද? අයාචිත තැපැල් (spam) ෆෝල්ඩරය බලන්න, නැතහොත් අලුත් සබැඳියක් ලබා ගන්න. |
| `auth.confirmCard.resend` | Send the link again | සබැඳිය නැවත එවන්න |
| `auth.confirmCard.sent` | We've sent a new link to {email}. It can take a few minutes to arrive. | අපි {email} වෙත අලුත් සබැඳියක් යැව්වා. එය ලැබීමට විනාඩි කිහිපයක් ගත විය හැක. |
| `auth.confirmCard.wrong` | Wrong address? | ලිපිනය වැරදිද? |
| `auth.confirmCard.changeTitle` | Correct your email address | ඔබේ විද්‍යුත් තැපැල් ලිපිනය නිවැරදි කරන්න |
| `auth.confirmCard.newEmail` | Your email address | ඔබේ විද්‍යුත් තැපැල් ලිපිනය |
| `auth.confirmCard.password` | Your FixIT password | ඔබේ FixIT මුරපදය |
| `auth.confirmCard.save` | Save and send the link | සුරකින්න, සබැඳිය එවන්න |
| `auth.confirmCard.taken` | This email address already has an account. | මෙම විද්‍යුත් තැපැල් ලිපිනයට දැනටමත් ගිණුමක් ඇත. |
| `auth.confirmCard.wrongPassword` | This isn't your password. Please check it and try again. | මෙය ඔබේ මුරපදය නොවේ. කරුණාකර එය පරීක්ෂා කර නැවත උත්සාහ කරන්න. |
| `auth.confirmCard.tooMany` | We've already sent you several emails. Please check your spam folder, or try again in an hour. | අපි දැනටමත් ඔබට පණිවිඩ කිහිපයක් යවා ඇත. අයාචිත තැපැල් (spam) ෆෝල්ඩරය බලන්න, නැතහොත් පැයකින් නැවත උත්සාහ කරන්න. |
| `auth.confirmCard.failed` | We couldn't send the link just now. Please check your connection and try again. | මේ මොහොතේ සබැඳිය යැවිය නොහැකි විය. කරුණාකර ඔබේ සම්බන්ධතාව පරීක්ෂා කර නැවත උත්සාහ කරන්න. |
| `auth.confirmCard.gateTitle` | Confirm your email address to post a job | වැඩක් පළ කිරීමට ඔබේ විද්‍යුත් තැපැල් ලිපිනය තහවුරු කරන්න |

## register

| Key | English | Sinhala |
| --- | --- | --- |
| `register.metaTitle` | Create an account | ගිණුමක් සාදන්න |
| `register.metaDescription` | Join FixIT for free. Post jobs and get quotes, or sign up as a professional and find work near you. | FixIT වෙත නොමිලේ එක්වන්න. වැඩ පළ කර මිල ගණන් ලබා ගන්න, නැතහොත් වෘත්තිකයෙකු ලෙස ලියාපදිංචි වී ඔබ අසල වැඩ සොයා ගන්න. |
| `register.steps.role` | Account type | ගිණුම් වර්ගය |
| `register.steps.customerDetails` | Your details | ඔබේ විස්තර |
| `register.steps.customerLocation` | Your location | ඔබේ ස්ථානය |
| `register.steps.providerDetails` | Your details | ඔබේ විස්තර |
| `register.steps.providerLocation` | Where you work | ඔබ වැඩ කරන තැන |
| `register.steps.providerWork` | Your work | ඔබේ වැඩ |
| `register.steps.providerDocuments` | Documents | ලේඛන |
| `register.screens.customerDetails.title` | Tell us about yourself | ඔබ ගැන අපට කියන්න |
| `register.screens.customerDetails.description` | Just a few details, then your location. | විස්තර කිහිපයක් පමණයි, ඉන්පසු ඔබේ ස්ථානය. |
| `register.screens.customerLocation.title` | Where are you? | ඔබ සිටින්නේ කොහේද? |
| `register.screens.customerLocation.description` | This helps us find professionals near you. | ඔබ අසල වෘත්තිකයන් සොයා ගැනීමට මෙය උපකාරී වේ. |
| `register.screens.providerDetails.title` | Tell us about yourself | ඔබ ගැන අපට කියන්න |
| `register.screens.providerDetails.description` | Let's start with the basics. | මූලික විස්තරවලින් පටන් ගනිමු. |
| `register.screens.providerLocation.title` | Where do you work? | ඔබ වැඩ කරන්නේ කොහේද? |
| `register.screens.providerLocation.description` | We'll show you jobs in the districts you choose. | ඔබ තෝරන දිස්ත්‍රික්කවල වැඩ අපි ඔබට පෙන්වන්නෙමු. |
| `register.screens.providerWork.title` | What work do you do? | ඔබ කරන්නේ කුමන වැඩද? |
| `register.screens.providerWork.description` | This helps us show you the right jobs. | ඔබට ගැළපෙන වැඩ පෙන්වීමට මෙය අපට උදව් වේ. |
| `register.screens.providerDocuments.title` | Add your documents | ඔබේ ලේඛන එක් කරන්න |
| `register.screens.providerDocuments.description` | We check every professional, so customers can hire you with confidence. | අපි සෑම වෘත්තිකයෙකුම පරීක්ෂා කරන නිසා පාරිභෝගිකයන්ට ඔබව විශ්වාසයෙන් කුලියට ගත හැක. |
| `register.roles.customer.tag` | I'm a customer | මම පාරිභෝගිකයෙක් |
| `register.roles.customer.title` | I need a job done | මට වැඩක් කරගන්න ඕනෑ |
| `register.roles.customer.description` | Post a job and get quotes from trusted professionals. | වැඩක් පළ කර විශ්වාසවන්ත වෘත්තිකයන්ගෙන් මිල ගණන් ලබා ගන්න. |
| `register.roles.customer.cta` | Continue as customer | පාරිභෝගිකයෙකු ලෙස ඉදිරියට |
| `register.roles.provider.tag` | I'm a professional | මම වෘත්තිකයෙක් |
| `register.roles.provider.title` | I want to find work | මට වැඩ සොයා ගන්න ඕනෑ |
| `register.roles.provider.description` | Show your skills and get jobs from customers near you. | ඔබේ දක්ෂතා පෙන්වා ඔබ අසල පාරිභෝගිකයන්ගෙන් වැඩ ලබා ගන්න. |
| `register.roles.provider.cta` | Continue as professional | වෘත්තිකයෙකු ලෙස ඉදිරියට |
| `register.asides.start.eyebrow` | Free to join | නොමිලේ එක්වන්න |
| `register.asides.start.title` | One place for every fix, big or small. | කුඩා හෝ විශාල, සෑම අලුත්වැඩියාවකටම එකම තැනක්. |
| `register.asides.start.points[0]` | For customers and professionals | පාරිභෝගිකයන්ට සහ වෘත්තිකයන්ට |
| `register.asides.start.points[1]` | Set up in a few minutes | මිනිත්තු කිහිපයකින් සූදානම් |
| `register.asides.start.points[2]` | Trusted, verified professionals | විශ්වාසවන්ත, තහවුරු කළ වෘත්තිකයන් |
| `register.asides.customer.eyebrow` | For customers | පාරිභෝගිකයන් සඳහා |
| `register.asides.customer.title` | Get it fixed, without the guesswork. | අනුමාන නැතිව, වැඩය හරියටම කරගන්න. |
| `register.asides.customer.points[0]` | Explain what you need, in your own words | ඔබට අවශ්‍ය දේ ඔබේම වචනවලින් කියන්න |
| `register.asides.customer.points[1]` | Compare quotations side by side | මිල ගණන් පැත්තෙන් පැත්තට සසඳන්න |
| `register.asides.customer.points[2]` | Choose the professional you trust | ඔබ විශ්වාස කරන වෘත්තිකයා තෝරන්න |
| `register.asides.provider.eyebrow` | For professionals | වෘත්තිකයන් සඳහා |
| `register.asides.provider.title` | More work, closer to home. | නිවසට ළඟින්, තවත් වැඩ. |
| `register.asides.provider.points[0]` | Find jobs near you | ඔබ අසල වැඩ සොයන්න |
| `register.asides.provider.points[1]` | Quote on your own terms | ඔබේම කොන්දේසි මත මිල දෙන්න |
| `register.asides.provider.points[2]` | Build a reputation with every job | සෑම වැඩකින්ම කීර්තිය ගොඩනඟන්න |
| `register.joinTitle` | Join FixIT | FixIT වෙත එක්වන්න |
| `register.joinText` | First, tell us how you'll use FixIT. | මුලින්ම, ඔබ FixIT භාවිතා කරන්නේ කෙසේදැයි අපට කියන්න. |
| `register.failed` | We couldn't create your account just now. Please check your connection and try again. | මේ මොහොතේ ඔබේ ගිණුම සෑදිය නොහැකි විය. කරුණාකර ඔබේ සම්බන්ධතාව පරීක්ෂා කර නැවත උත්සාහ කරන්න. |
| `register.creating` | Creating your account… | ගිණුම සාදමින්… |
| `register.create` | Create my account | මගේ ගිණුම සාදන්න |
| `register.continue` | Continue | ඉදිරියට |
| `register.agree` | By creating an account, you agree to our {terms} and {privacy}. | ගිණුමක් සෑදීමෙන්, ඔබ අපගේ {terms} සහ {privacy} වලට එකඟ වේ. |
| `register.terms` | Terms | නියමයන් |
| `register.privacy` | Privacy Policy | රහස්‍යතා ප්‍රතිපත්තිය |
| `register.stepOf` | Step {current} of {total} | පියවර {current} / {total} |
| `register.haveAccount` | Already have an account? {link} | දැනටමත් ගිණුමක් තිබේද? {link} |
| `register.titles.Mr.` | Mr. | මයා |
| `register.titles.Mrs.` | Mrs. | මිය |
| `register.titles.Dr.` | Dr. | වෛද්‍ය |
| `register.titles.Prof.` | Prof. | මහාචාර්‍ය |
| `register.titles.Other` | Other | වෙනත් |
| `register.experience.Less than 1 year` | Less than 1 year | අවුරුද්දකට අඩු |
| `register.experience.1–3 years` | 1–3 years | අවුරුදු 1–3 |
| `register.experience.3–5 years` | 3–5 years | අවුරුදු 3–5 |
| `register.experience.5–10 years` | 5–10 years | අවුරුදු 5–10 |
| `register.experience.Over 10 years` | Over 10 years | අවුරුදු 10ට වැඩි |
| `register.fields.title` | Title | ගෞරව නාමය |
| `register.fields.customTitle` | Your title | ඔබේ ගෞරව නාමය |
| `register.fields.customTitlePlaceholder` | Like Ms. or Rev. | උදා. මෙනෙවිය හෝ පූජ්‍ය |
| `register.fields.firstName` | First name | මුල් නම |
| `register.fields.lastName` | Last name | වාසගම |
| `register.fields.mobile` | Mobile number | ජංගම දුරකථන අංකය |
| `register.fields.phone` | Phone number | දුරකථන අංකය |
| `register.fields.email` | Email address | විද්‍යුත් තැපැල් ලිපිනය |
| `register.fields.password` | Create a password | මුරපදයක් සාදන්න |
| `register.fields.passwordHint` | At least {min} characters. You'll use it with your email to log in. | අවම වශයෙන් අකුරු {min}ක්. ඇතුළු වීමට ඔබේ විද්‍යුත් තැපෑල සමඟ මෙය භාවිතා කරයි. |
| `register.fields.province` | Province | පළාත |
| `register.fields.provincePlaceholder` | Choose your province | ඔබේ පළාත තෝරන්න |
| `register.fields.district` | District | දිස්ත්‍රික්කය |
| `register.fields.districtPlaceholder` | Choose your district | ඔබේ දිස්ත්‍රික්කය තෝරන්න |
| `register.fields.districtFirst` | Choose a province first | මුලින්ම පළාතක් තෝරන්න |
| `register.fields.landmark` | Nearest landmark | ළඟම ඇති සලකුණ |
| `register.fields.landmarkHint` | A well-known place nearby helps professionals find you. | අසල ඇති ප්‍රසිද්ධ ස්ථානයක් වෘත්තිකයන්ට ඔබව සොයා ගැනීමට උපකාරී වේ. |
| `register.fields.landmarkPlaceholder` | Like “next to the Maharagama post office” | උදා. “මහරගම තැපැල් කන්තෝරුව අසල” |
| `register.fields.otherContact` | Other contact person | වෙනත් සම්බන්ධතා පුද්ගලයෙක් |
| `register.fields.otherContactNote` | We'll call them only if we can't reach you. | ඔබව සම්බන්ධ කරගත නොහැකි වුවහොත් පමණක් අපි ඔවුන්ට කතා කරන්නෙමු. |
| `register.fields.otherContactPrompt` | Someone we can call if we can't reach you. | ඔබව සම්බන්ධ කරගත නොහැකි විට අපට කතා කළ හැකි කෙනෙක්. |
| `register.fields.theirName` | Their name | ඔවුන්ගේ නම |
| `register.fields.theirPhone` | Their phone number | ඔවුන්ගේ දුරකථන අංකය |
| `register.fields.removePerson` | Remove this person | මෙම පුද්ගලයා ඉවත් කරන්න |
| `register.fields.addPerson` | Add a person | පුද්ගලයෙකු එක් කරන්න |
| `register.fields.providerType` | Are you a person or a company? | ඔබ පුද්ගලයෙක්ද, සමාගමක්ද? |
| `register.fields.person.title` | Person | පුද්ගලයා |
| `register.fields.person.description` | I work under my own name | මම මගේම නමින් වැඩ කරමි |
| `register.fields.company.title` | Company | සමාගම |
| `register.fields.company.description` | We are a registered business | අපි ලියාපදිංචි ව්‍යාපාරයක් |
| `register.fields.companyLogo` | Company logo | සමාගම් ලාංඡනය |
| `register.fields.profilePhoto` | Profile photo | පැතිකඩ ඡායාරූපය |
| `register.fields.logoHint` | Customers will see this on your profile. | පාරිභෝගිකයන් මෙය ඔබේ පැතිකඩෙහි දකිනු ඇත. |
| `register.fields.photoHint` | A clear photo of your face. Customers will see it. | ඔබේ මුහුණේ පැහැදිලි ඡායාරූපයක්. පාරිභෝගිකයන් එය දකිනු ඇත. |
| `register.fields.companyName` | Company name | සමාගමේ නම |
| `register.fields.permanentAddress` | Permanent address | ස්ථිර ලිපිනය |
| `register.fields.addressPlaceholder` | House number, street, town | නිවස අංකය, වීදිය, නගරය |
| `register.fields.whereCompanyNow` | Where is your company now? | ඔබේ සමාගම දැන් පිහිටා ඇත්තේ කොහේද? |
| `register.fields.whereLiveNow` | Where do you live now? | ඔබ දැන් ජීවත් වන්නේ කොහේද? |
| `register.fields.sameAddress` | Same as permanent address | ස්ථිර ලිපිනයම වේ |
| `register.fields.currentLocation` | Current location | වත්මන් ස්ථානය |
| `register.fields.currentLivingLocation` | Current living location | වත්මන් පදිංචි ස්ථානය |
| `register.fields.coverage` | Which districts do you take jobs in? | ඔබ වැඩ භාර ගන්නේ කුමන දිස්ත්‍රික්කවලද? |
| `register.fields.coverageHint` | Tap every district you can travel to. | ඔබට ගමන් කළ හැකි සෑම දිස්ත්‍රික්කයක්ම තෝරන්න. |
| `register.fields.allChosen` | All 25 districts chosen | දිස්ත්‍රික්ක 25ම තෝරා ඇත |
| `register.fields.someChosen` | {count} of {total} chosen | {total}න් {count}ක් තෝරා ඇත |
| `register.fields.clearAll` | Clear all | සියල්ල ඉවත් කරන්න |
| `register.fields.chooseAllSriLanka` | Choose all of Sri Lanka | මුළු ශ්‍රී ලංකාවම තෝරන්න |
| `register.fields.clear` | Clear | ඉවත් කරන්න |
| `register.fields.chooseAll` | Choose all | සියල්ල තෝරන්න |
| `register.fields.clearIn` | Clear {province} | {province} ඉවත් කරන්න |
| `register.fields.chooseAllIn` | Choose all in {province} | {province} තුළ සියල්ල තෝරන්න |
| `register.fields.companyFields` | Your company's fields | ඔබේ සමාගමේ ක්ෂේත්‍ර |
| `register.fields.yourFields` | Your fields | ඔබේ ක්ෂේත්‍ර |
| `register.fields.fieldsHint` | Tap every type of work you do. | ඔබ කරන සෑම වැඩ වර්ගයක්ම තෝරන්න. |
| `register.fields.otherWork` | Any other work you do? | ඔබ කරන වෙනත් වැඩ තිබේද? |
| `register.fields.otherWorkPlaceholder` | Like solar panels or pool cleaning | උදා. සූර්‍ය පැනල හෝ තටාක පිරිසිදු කිරීම |
| `register.fields.experience` | Years of experience | පළපුරුදු වසර |
| `register.fields.employment` | How do you work now? | ඔබ දැන් වැඩ කරන්නේ කෙසේද? |
| `register.fields.contractor.title` | Contractor | කොන්ත්‍රාත්කරු |
| `register.fields.contractor.description` | I work for myself | මම මටම වැඩ කරමි |
| `register.fields.employee.title` | Employee | සේවකයා |
| `register.fields.employee.description` | I work for an employer | මම සේවා යෝජකයෙකු යටතේ වැඩ කරමි |
| `register.fields.employer` | Current employer | වත්මන් සේවා යෝජකයා |
| `register.fields.employerPlaceholder` | Company name | සමාගමේ නම |
| `register.fields.designation` | Your job title | ඔබේ තනතුර |
| `register.fields.designationPlaceholder` | Like Senior Technician | උදා. ජ්‍යෙෂ්ඨ කාර්මික ශිල්පී |
| `register.fields.docsPrivate` | Your documents are kept private. We only use them to check your account. | ඔබේ ලේඛන පෞද්ගලිකව තබා ගනී. අපි ඒවා භාවිතා කරන්නේ ඔබේ ගිණුම පරීක්ෂා කිරීමට පමණි. |
| `register.fields.brNumber` | Business registration (BR) number | ව්‍යාපාර ලියාපදිංචි (BR) අංකය |
| `register.fields.brHint` | You'll find it on your BR certificate. | එය ඔබේ BR සහතිකයේ ඇත. |
| `register.fields.brFiles` | Copy of your BR certificate | ඔබේ BR සහතිකයේ පිටපතක් |
| `register.fields.brFilesHint` | A scan or a clear photo of every page. | සෑම පිටුවකම ස්කෑන් පිටපතක් හෝ පැහැදිලි ඡායාරූපයක්. |
| `register.fields.companyFiles` | Company profile and proof | සමාගම් පැතිකඩ සහ සාක්ෂි |
| `register.fields.companyFilesHint` | Your company profile, CIDA registration or other certificates. | ඔබේ සමාගම් පැතිකඩ, CIDA ලියාපදිංචිය හෝ වෙනත් සහතික. |
| `register.fields.nicNumber` | NIC number | NIC අංකය |
| `register.fields.nicHint` | 12 numbers (like 198512345678), or 9 numbers and a V (like 851234567V). | ඉලක්කම් 12ක් (උදා. 198512345678), හෝ ඉලක්කම් 9ක් සහ V (උදා. 851234567V). |
| `register.fields.nicFiles` | Copy of your NIC | ඔබේ NIC පිටපතක් |
| `register.fields.nicFilesHint` | Show both the front and the back. You can add two photos or one scan. | ඉදිරිපස සහ පසුපස දෙකම පෙන්වන්න. ඡායාරූප දෙකක් හෝ එක් ස්කෑන් පිටපතක් එක් කළ හැක. |
| `register.fields.qualifications` | Qualifications | සුදුසුකම් |
| `register.fields.qualificationsHint` | NVQ, diploma, licence or other certificates. | NVQ, ඩිප්ලෝමා, බලපත්‍ර හෝ වෙනත් සහතික. |
| `register.fields.experienceFiles` | Proof of work experience | වැඩ පළපුරුද්දේ සාක්ෂි |
| `register.fields.experienceFilesHint` | Service letters, or letters from past customers. | සේවා සහතික, හෝ පෙර පාරිභෝගිකයන්ගේ ලිපි. |
| `register.upload.yourPhoto` | Your photo | ඔබේ ඡායාරූපය |
| `register.upload.yourLogo` | Your company logo | ඔබේ සමාගම් ලාංඡනය |
| `register.upload.change` | Change | වෙනස් කරන්න |
| `register.upload.choosePicture` | Choose a picture | පින්තූරයක් තෝරන්න |
| `register.upload.remove` | Remove | ඉවත් කරන්න |
| `register.upload.photoType` | Please choose a JPG, PNG or WebP picture. | කරුණාකර JPG, PNG හෝ WebP පින්තූරයක් තෝරන්න. |
| `register.upload.photoSize` | Please choose a picture under {mb} MB. | කරුණාකර MB {mb}ට අඩු පින්තූරයක් තෝරන්න. |
| `register.upload.docType` | Only PDF and JPG files can be added. | PDF සහ JPG ගොනු පමණක් එක් කළ හැක. |
| `register.upload.docSize` | Each file must be under {mb} MB. | සෑම ගොනුවක්ම MB {mb}ට අඩු විය යුතුය. |
| `register.upload.tooMany` | You can add up to {max} files here. | මෙහි ගොනු {max}ක් දක්වා එක් කළ හැක. |
| `register.upload.full` | {max} files added | ගොනු {max}ක් එක් කර ඇත |
| `register.upload.addAnother` | Add another file | තවත් ගොනුවක් එක් කරන්න |
| `register.upload.chooseFiles` | Choose files | ගොනු තෝරන්න |
| `register.upload.accepted` | PDF or JPG, up to {mb} MB | PDF හෝ JPG, MB {mb} දක්වා |
| `register.errors.phoneRequired` | Please enter your phone number. | කරුණාකර ඔබේ දුරකථන අංකය ඇතුළත් කරන්න. |
| `register.errors.mobileRequired` | Please enter your mobile number. | කරුණාකර ඔබේ ජංගම දුරකථන අංකය ඇතුළත් කරන්න. |
| `register.errors.phoneInvalid` | Please check your phone number, like 011 234 5678. | කරුණාකර ඔබේ දුරකථන අංකය පරීක්ෂා කරන්න, උදා. 011 234 5678. |
| `register.errors.mobileInvalid` | Please check your mobile number, like 077 123 4567. | කරුණාකර ඔබේ ජංගම අංකය පරීක්ෂා කරන්න, උදා. 077 123 4567. |
| `register.errors.emailRequired` | Please enter your email address. | කරුණාකර ඔබේ විද්‍යුත් තැපැල් ලිපිනය ඇතුළත් කරන්න. |
| `register.errors.emailInvalid` | Please check your email, like name@example.com. | කරුණාකර ඔබේ විද්‍යුත් තැපෑල පරීක්ෂා කරන්න, උදා. name@example.com. |
| `register.errors.passwordRequired` | Please enter your password. | කරුණාකර ඔබේ මුරපදය ඇතුළත් කරන්න. |
| `register.errors.passwordShort` | Your password needs at least {min} characters. | ඔබේ මුරපදයට අවම වශයෙන් අකුරු {min}ක් අවශ්‍යයි. |
| `register.errors.firstName` | Please enter your first name. | කරුණාකර ඔබේ මුල් නම ඇතුළත් කරන්න. |
| `register.errors.lastName` | Please enter your last name. | කරුණාකර ඔබේ වාසගම ඇතුළත් කරන්න. |
| `register.errors.title` | Please choose your title. | කරුණාකර ඔබේ ගෞරව නාමය තෝරන්න. |
| `register.errors.customTitle` | Please enter your title. | කරුණාකර ඔබේ ගෞරව නාමය ඇතුළත් කරන්න. |
| `register.errors.province` | Please choose your province. | කරුණාකර ඔබේ පළාත තෝරන්න. |
| `register.errors.district` | Please choose your district. | කරුණාකර ඔබේ දිස්ත්‍රික්කය තෝරන්න. |
| `register.errors.provinceFirst` | Choose your province first, then your district. | මුලින්ම ඔබේ පළාත, ඉන්පසු දිස්ත්‍රික්කය තෝරන්න. |
| `register.errors.otherName` | Please enter their name. | කරුණාකර ඔවුන්ගේ නම ඇතුළත් කරන්න. |
| `register.errors.otherPhone` | Please enter their number, like 077 123 4567. | කරුණාකර ඔවුන්ගේ අංකය ඇතුළත් කරන්න, උදා. 077 123 4567. |
| `register.errors.logo` | Please add your company logo. | කරුණාකර ඔබේ සමාගම් ලාංඡනය එක් කරන්න. |
| `register.errors.photo` | Please add a photo of yourself. | කරුණාකර ඔබේ ඡායාරූපයක් එක් කරන්න. |
| `register.errors.companyName` | Please enter your company name. | කරුණාකර ඔබේ සමාගමේ නම ඇතුළත් කරන්න. |
| `register.errors.companyAddress` | Please enter your company's permanent address. | කරුණාකර ඔබේ සමාගමේ ස්ථිර ලිපිනය ඇතුළත් කරන්න. |
| `register.errors.address` | Please enter your permanent address. | කරුණාකර ඔබේ ස්ථිර ලිපිනය ඇතුළත් කරන්න. |
| `register.errors.companyNow` | Please enter where your company is now. | කරුණාකර ඔබේ සමාගම දැන් ඇති ස්ථානය ඇතුළත් කරන්න. |
| `register.errors.liveNow` | Please enter where you live now. | කරුණාකර ඔබ දැන් ජීවත් වන ස්ථානය ඇතුළත් කරන්න. |
| `register.errors.coverage` | Please choose at least one district. | කරුණාකර අවම වශයෙන් එක් දිස්ත්‍රික්කයක් තෝරන්න. |
| `register.errors.workFields` | Please choose at least one type of work. | කරුණාකර අවම වශයෙන් එක් වැඩ වර්ගයක් තෝරන්න. |
| `register.errors.experience` | Please choose your years of experience. | කරුණාකර ඔබේ පළපුරුදු වසර තෝරන්න. |
| `register.errors.employment` | Please choose how you work now. | කරුණාකර ඔබ දැන් වැඩ කරන ආකාරය තෝරන්න. |
| `register.errors.employer` | Please enter your employer's name. | කරුණාකර ඔබේ සේවා යෝජකයාගේ නම ඇතුළත් කරන්න. |
| `register.errors.designation` | Please enter your job title. | කරුණාකර ඔබේ තනතුර ඇතුළත් කරන්න. |
| `register.errors.brNumber` | Please enter your BR number. | කරුණාකර ඔබේ BR අංකය ඇතුළත් කරන්න. |
| `register.errors.brFiles` | Please add a copy of your BR certificate. | කරුණාකර ඔබේ BR සහතිකයේ පිටපතක් එක් කරන්න. |
| `register.errors.nicNumber` | Please enter your NIC number. | කරුණාකර ඔබේ NIC අංකය ඇතුළත් කරන්න. |
| `register.errors.nicInvalid` | Please check your NIC number. It has 12 numbers, or 9 numbers and a V or X. | කරුණාකර ඔබේ NIC අංකය පරීක්ෂා කරන්න. එහි ඉලක්කම් 12ක්, හෝ ඉලක්කම් 9ක් සහ V හෝ X ඇත. |
| `register.errors.nicFiles` | Please add a copy of your NIC. | කරුණාකර ඔබේ NIC පිටපතක් එක් කරන්න. |
| `register.errors.emailTaken` | This email address already has an account. Log in instead, or use another address. | මෙම විද්‍යුත් තැපැල් ලිපිනයට දැනටමත් ගිණුමක් ඇත. එයට ඇතුළු වන්න, නැතහොත් වෙනත් ලිපිනයක් යොදන්න. |
| `register.providerMetaTitle` | Become a Provider | සේවා සපයන්නෙකු වන්න |
| `register.providerMetaDescription` | Join FixIT as a professional. Create a profile, find jobs near you and send your quotations. | වෘත්තිකයෙකු ලෙස FixIT සමඟ එක් වන්න. පැතිකඩක් සාදා, ඔබ අවට වැඩ සොයා, ඔබේ මිල ගණන් යවන්න. |
| `register.tooMany` | Too many accounts were created from your connection. Please try again in an hour. | ඔබේ සම්බන්ධතාවෙන් ගිණුම් වැඩි ගණනක් සාදා ඇත. කරුණාකර පැයකින් නැවත උත්සාහ කරන්න. |

## about

| Key | English | Sinhala |
| --- | --- | --- |
| `about.metaTitle` | About Us | අප ගැන |
| `about.metaDescription` | FixIT is being built to connect customers across Sri Lanka with skilled maintenance and repair professionals, built around trust and clarity. | විශ්වාසය සහ පැහැදිලිභාවය මත පදනම්ව, ශ්‍රී ලංකාව පුරා පාරිභෝගිකයන් දක්ෂ නඩත්තු සහ අලුත්වැඩියා වෘත්තිකයන් සමඟ සම්බන්ධ කිරීමට FixIT ගොඩනඟමින් පවතී. |
| `about.hero.eyebrow` | A better connection | වඩා හොඳ සම්බන්ධතාවක් |
| `about.hero.title` | Good people. Good work. | හොඳ මිනිසුන්. හොඳ වැඩ. |
| `about.hero.titleAccent` | A place to bring them together. | ඔවුන් එක්කරන තැනක්. |
| `about.hero.text` | Every space needs a little care. And behind every well-maintained home or business is someone with the right skills. | සෑම ඉඩකටම පොඩි රැකවරණයක් අවශ්‍යයි. හොඳින් නඩත්තු කළ සෑම නිවසක් හෝ ව්‍යාපාරයක් පිටුපසම නිවැරදි දක්ෂතා ඇති කෙනෙක් සිටී. |
| `about.hero.badgeTitle` | Made for Sri Lanka | ශ්‍රී ලංකාව වෙනුවෙන් |
| `about.hero.badgeText` | For homes and businesses across the island | දිවයින පුරා නිවාස සහ ව්‍යාපාර සඳහා |
| `about.mission.label` | Our mission | අපගේ මෙහෙවර |
| `about.mission.lead` | FixIT is being built to connect customers across Sri Lanka with skilled maintenance and repair professionals. | ශ්‍රී ලංකාව පුරා පාරිභෝගිකයන් දක්ෂ නඩත්තු සහ අලුත්වැඩියා වෘත්තිකයන් සමඟ සම්බන්ධ කිරීමට FixIT ගොඩනඟමින් පවතී. |
| `about.mission.rest` | A place where you can explain what you need, compare private quotations and choose the person who feels right for your job. | ඔබට අවශ්‍ය දේ පැහැදිලි කර, පෞද්ගලික මිල ගණන් සසඳා, ඔබේ වැඩයට සුදුසුම කෙනා තෝරා ගත හැකි තැනක්. |
| `about.values.eyebrow` | What we stand for | අප පෙනී සිටින්නේ |
| `about.values.title` | Trust starts with clarity. | විශ්වාසය ඇරඹෙන්නේ පැහැදිලිභාවයෙනි. |
| `about.values.description` | Four commitments shape every part of FixIT, for customers and professionals alike. | පාරිභෝගිකයන්ට සහ වෘත්තිකයන්ට එක සේ, FixIT හි සෑම කොටසක්ම හැඩගස්වන්නේ කැපවීම් හතරකි. |
| `about.values.items[0].title` | Honest profiles | අවංක පැතිකඩ |
| `about.values.items[0].description` | Experience and past work shown as they are, so you can judge for yourself. | ඔබටම විනිශ්චය කළ හැකි වන සේ අත්දැකීම් සහ පෙර වැඩ ඇති සැටියෙන්ම පෙන්වයි. |
| `about.values.items[1].title` | Transparent verification | විනිවිද පෙනෙන තහවුරු කිරීම |
| `about.values.items[1].description` | A clear Verified badge for professionals whose documents we've reviewed. | අප ලේඛන සමාලෝචනය කළ වෘත්තිකයන්ට පැහැදිලි 'තහවුරු කළ' ලාංඡනයක්. |
| `about.values.items[2].title` | Private contact details | පෞද්ගලික සම්බන්ධතා විස්තර |
| `about.values.items[2].description` | Your address and phone number stay private until a job is confirmed. | වැඩයක් තහවුරු වන තුරු ඔබේ ලිපිනය සහ දුරකථන අංකය පෞද්ගලිකව පවතී. |
| `about.values.items[3].title` | Arrangements both confirm | දෙපසම තහවුරු කරන එකඟතා |
| `about.values.items[3].description` | Price, scope and timing are agreed by both sides before any work begins. | ඕනෑම වැඩක් ඇරඹීමට පෙර මිල, විෂය පථය සහ කාලය දෙපසම එකඟ වේ. |
| `about.audiences.eyebrow` | Built for both sides | දෙපිරිසටම නිර්මාණය කළා |
| `about.audiences.title` | Fair for everyone involved. | සම්බන්ධ සැමට සාධාරණයි. |
| `about.audiences.description` | Customers stay in control. Professionals get the opportunity to let their work speak for itself. | පාරිභෝගිකයන්ට පාලනය ඔවුන් අතේ. වෘත්තිකයන්ට ඔවුන්ගේ වැඩවලින්ම කතා කිරීමට අවස්ථාව. |
| `about.audiences.customersTag` | For customers | පාරිභෝගිකයන් සඳහා |
| `about.audiences.customersTitle` | You stay in control. | පාලනය ඔබ අතේ. |
| `about.audiences.customerPoints[0]` | Explain what you need, in your own words | ඔබට අවශ්‍ය දේ ඔබේම වචනවලින් කියන්න |
| `about.audiences.customerPoints[1]` | Compare private quotations side by side | පෞද්ගලික මිල ගණන් පැත්තෙන් පැත්තට සසඳන්න |
| `about.audiences.customerPoints[2]` | Approve the work before you sign off | අවසන් කිරීමට පෙර වැඩය අනුමත කරන්න |
| `about.audiences.providersTag` | For professionals | වෘත්තිකයන් සඳහා |
| `about.audiences.providersTitle` | Let your work speak for itself. | ඔබේ වැඩවලින්ම කතා කරන්න. |
| `about.audiences.providerPoints[0]` | Find jobs near you | ඔබ අසල වැඩ සොයන්න |
| `about.audiences.providerPoints[1]` | Quote on your own terms | ඔබේම කොන්දේසි මත මිල දෙන්න |
| `about.audiences.providerPoints[2]` | Build a reputation with every job | සෑම වැඩකින්ම කීර්තිය ගොඩනඟන්න |
| `about.closing.title` | Built for Sri Lanka. | ශ්‍රී ලංකාව වෙනුවෙන්. |
| `about.closing.titleAccent` | Built around trust. | විශ්වාසය මත ගොඩනඟා. |
| `about.closing.text` | We'd love to hear from you, whether you have a question, an idea or a job that needs doing. | ඔබට ප්‍රශ්නයක්, අදහසක් හෝ කළ යුතු වැඩක් තිබේ නම්, ඔබෙන් අසන්නට අපි කැමැත්තෙමු. |
| `about.closing.contact` | Get in touch | අප අමතන්න |
| `about.closing.how` | See how it works | ක්‍රියාවලිය බලන්න |

## howPage

| Key | English | Sinhala |
| --- | --- | --- |
| `howPage.metaTitle` | How It Works | ක්‍රියාවලිය |
| `howPage.metaDescription` | Post a job for free, receive private quotations, choose the right professional and approve the work before you sign off. Here's how FixIT works, step by step. | නොමිලේ වැඩක් පළ කර, පෞද්ගලික මිල ගණන් ලබා, නිවැරදි වෘත්තිකයා තෝරා, අවසන් කිරීමට පෙර වැඩය අනුමත කරන්න. FixIT ක්‍රියා කරන ආකාරය පියවරෙන් පියවර මෙන්න. |
| `howPage.eyebrow` | Simple from the start | මුල සිටම සරලයි |
| `howPage.title` | Your job. The right professional. | ඔබේ වැඩය. නිවැරදි වෘත්තිකයා. |
| `howPage.titleAccent` | A little less worry. | කරදර ටිකක් අඩුවෙන්. |
| `howPage.text` | You make the choices. We help you make the connection, from the first quotation to the final review. | තේරීම් කරන්නේ ඔබයි. පළමු මිල ගණනේ සිට අවසාන සමාලෝචනය දක්වා සම්බන්ධ වීමට අපි උදව් කරමු. |
| `howPage.postFirst` | Post your first job | ඔබේ පළමු වැඩය පළ කරන්න |
| `howPage.browse` | Browse services | සේවා බලන්න |
| `howPage.visual.private` | Your details stay private | ඔබේ විස්තර පෞද්ගලිකයි |
| `howPage.visual.yourJob` | Your job | ඔබේ වැඩය |
| `howPage.visual.progress[0]` | Job posted | වැඩය පළ කළා |
| `howPage.visual.progress[1]` | Quotations received | මිල ගණන් ලැබුණා |
| `howPage.visual.progress[2]` | Professional chosen | වෘත්තිකයා තේරුවා |
| `howPage.visual.progress[3]` | Work approved | වැඩය අනුමත කළා |
| `howPage.journey.eyebrow` | Step by step | පියවරෙන් පියවර |
| `howPage.journey.title` | From first post to final review. | පළමු පළ කිරීමේ සිට අවසාන සමාලෝචනය දක්වා. |
| `howPage.journey.description` | Here's exactly what happens at each stage, and how you stay in control the whole way. | සෑම අදියරකදීම හරියටම සිදු වන්නේ කුමක්ද, සහ මුළු ගමනේදීම පාලනය ඔබ අතේ තබා ගන්නේ කෙසේද යන්න මෙන්න. |
| `howPage.journey.part` | Part {number} · {label} | {number} වන කොටස · {label} |
| `howPage.journey.stepLabel` | Step {number}:  | {number} වන පියවර:  |
| `howPage.journey.freeNote` | Free to post. No obligation to accept. | පළ කිරීම නොමිලේ. පිළිගැනීමට බැඳීමක් නැත. |
| `howPage.journey.phases[0].label` | Before the work starts | වැඩ ඇරඹීමට පෙර |
| `howPage.journey.phases[0].title` | Find the right person, on your terms. | ඔබේ කොන්දේසි මත නිවැරදි කෙනා සොයන්න. |
| `howPage.journey.phases[0].description` | Post once, hear from skilled professionals and choose who you're comfortable with. Nothing is agreed until you say so. | එක් වරක් පළ කර, දක්ෂ වෘත්තිකයන්ගෙන් අසා, ඔබට පහසු කෙනා තෝරන්න. ඔබ කියන තුරු කිසිවක් එකඟ වන්නේ නැත. |
| `howPage.journey.phases[0].steps[0].title` | Post your job | ඔබේ වැඩය පළ කරන්න |
| `howPage.journey.phases[0].steps[0].description` | Tell us what you need, where you are and when you need it. Posting is free, and you're never obliged to accept a quotation. | ඔබට අවශ්‍ය දේ, ඔබ සිටින තැන සහ අවශ්‍ය කාලය අපට කියන්න. පළ කිරීම නොමිලේ, ඕනෑම මිල ගණනක් පිළිගැනීමට ඔබ බැඳී නැත. |
| `howPage.journey.phases[0].steps[0].points[0]` | Free to post | පළ කිරීම නොමිලේ |
| `howPage.journey.phases[0].steps[0].points[1]` | Takes a couple of minutes | මිනිත්තු කිහිපයක් පමණි |
| `howPage.journey.phases[0].steps[0].note` |  |  |
| `howPage.journey.phases[0].steps[1].title` | Receive quotations | මිල ගණන් ලබා ගන්න |
| `howPage.journey.phases[0].steps[1].description` | Skilled professionals who can help send you their private offers, made for your job. | උදව් කළ හැකි දක්ෂ වෘත්තිකයන් ඔබේ වැඩයටම සකස් කළ පෞද්ගලික මිල ගණන් එවයි. |
| `howPage.journey.phases[0].steps[1].points[0]` | Private offers | පෞද්ගලික මිල |
| `howPage.journey.phases[0].steps[1].points[1]` | No obligation | බැඳීමක් නැත |
| `howPage.journey.phases[0].steps[1].note` |  |  |
| `howPage.journey.phases[0].steps[2].title` | Compare & choose | සසඳා තෝරන්න |
| `howPage.journey.phases[0].steps[2].description` | Review experience, profiles and prices side by side, not just the lowest number. The choice is yours. | අඩුම මිල පමණක් නොව, අත්දැකීම්, පැතිකඩ සහ මිල පැත්තෙන් පැත්තට බලන්න. තේරීම ඔබේයි. |
| `howPage.journey.phases[0].steps[2].points[0]` | Verified badges | තහවුරු කළ ලාංඡන |
| `howPage.journey.phases[0].steps[2].points[1]` | Experience | අත්දැකීම් |
| `howPage.journey.phases[0].steps[2].points[2]` | Price & timing | මිල සහ කාලය |
| `howPage.journey.phases[0].steps[2].note` |  |  |
| `howPage.journey.phases[0].steps[3].title` | Agree on the details, together | විස්තර එක්ව එකඟ වන්න |
| `howPage.journey.phases[0].steps[3].description` | Once you choose a professional, you both confirm the price, scope, start date and duration. The job is assigned only after both confirmations. | ඔබ වෘත්තිකයෙකු තේරූ පසු, මිල, විෂය පථය, ආරම්භක දිනය සහ කාලසීමාව දෙදෙනාම තහවුරු කරයි. දෙපසම තහවුරු කළ පසුව පමණක් වැඩය පැවරේ. |
| `howPage.journey.phases[0].steps[3].points[0]` | Price | මිල |
| `howPage.journey.phases[0].steps[3].points[1]` | Scope | විෂය පථය |
| `howPage.journey.phases[0].steps[3].points[2]` | Start date | ආරම්භක දිනය |
| `howPage.journey.phases[0].steps[3].points[3]` | Duration | කාලසීමාව |
| `howPage.journey.phases[0].steps[3].note` | Your exact address and phone number stay private until you've both confirmed. | ඔබ දෙදෙනාම තහවුරු කරන තුරු ඔබේ නිශ්චිත ලිපිනය සහ දුරකථන අංකය පෞද්ගලිකව පවතී. |
| `howPage.journey.phases[1].label` | Once work begins | වැඩ ඇරඹුණු පසු |
| `howPage.journey.phases[1].title` | Stay in the loop until it's done right. | හරියට නිම වන තුරු දැනුවත්ව සිටින්න. |
| `howPage.journey.phases[1].description` | Keep talking, keep track and only sign off when you're happy with the result. | දිගටම කතා කරන්න, ප්‍රගතිය බලන්න, ප්‍රතිඵලයෙන් සතුටු වූ විට පමණක් අවසන් කරන්න. |
| `howPage.journey.phases[1].steps[0].title` | Stay informed as work moves forward | වැඩ ඉදිරියට යන විට දැනුවත්ව සිටින්න |
| `howPage.journey.phases[1].steps[0].description` | Private messages and progress updates keep you connected with your professional from start to finish. | පෞද්ගලික පණිවිඩ සහ ප්‍රගති යාවත්කාලීන මුල සිට අග දක්වා ඔබේ වෘත්තිකයා සමඟ ඔබව සම්බන්ධ කර තබයි. |
| `howPage.journey.phases[1].steps[0].points[0]` | Private messages | පෞද්ගලික පණිවිඩ |
| `howPage.journey.phases[1].steps[0].points[1]` | Progress updates | ප්‍රගති යාවත්කාලීන |
| `howPage.journey.phases[1].steps[0].note` |  |  |
| `howPage.journey.phases[1].steps[1].title` | Inspect and approve | පරීක්ෂා කර අනුමත කරන්න |
| `howPage.journey.phases[1].steps[1].description` | When the work is finished, you inspect it first. Then approve it, request a correction or raise a dispute. | වැඩය අවසන් වූ විට මුලින්ම ඔබ එය පරීක්ෂා කරයි. ඉන්පසු අනුමත කරන්න, නිවැරදි කිරීමක් ඉල්ලන්න හෝ පැමිණිල්ලක් ඉදිරිපත් කරන්න. |
| `howPage.journey.phases[1].steps[1].points[0]` | Approve | අනුමත කරන්න |
| `howPage.journey.phases[1].steps[1].points[1]` | Request a correction | නිවැරදි කිරීමක් ඉල්ලන්න |
| `howPage.journey.phases[1].steps[1].points[2]` | Raise a dispute | පැමිණිල්ලක් ඉදිරිපත් කරන්න |
| `howPage.journey.phases[1].steps[1].note` |  |  |
| `howPage.journey.phases[1].steps[2].title` | Help good work get recognised | හොඳ වැඩ ඇගයීමට උදව් කරන්න |
| `howPage.journey.phases[1].steps[2].description` | Leave one review after the job is complete. Your experience helps the next customer choose with confidence. | වැඩය අවසන් වූ පසු එක් සමාලෝචනයක් තබන්න. ඔබේ අත්දැකීම ඊළඟ පාරිභෝගිකයාට විශ්වාසයෙන් තෝරා ගැනීමට උදව් වේ. |
| `howPage.journey.phases[1].steps[2].points[0]` | Quality | ගුණාත්මකභාවය |
| `howPage.journey.phases[1].steps[2].points[1]` | Professionalism | වෘත්තීයභාවය |
| `howPage.journey.phases[1].steps[2].points[2]` | Communication | සන්නිවේදනය |
| `howPage.journey.phases[1].steps[2].points[3]` | Punctuality | කාලය රැකීම |
| `howPage.journey.phases[1].steps[2].note` |  |  |

## contact

| Key | English | Sinhala |
| --- | --- | --- |
| `contact.metaTitle` | Contact Us | අමතන්න |
| `contact.metaDescription` | Questions about a job, joining as a professional or anything else? Send the FixIT team a message. | වැඩක් ගැන, වෘත්තිකයෙකු ලෙස එක්වීම ගැන හෝ වෙනත් ඕනෑම දෙයක් ගැන ප්‍රශ්න තිබේද? FixIT කණ්ඩායමට පණිවිඩයක් එවන්න. |
| `contact.eyebrow` | We're here to help | උදව් කිරීමට අපි සිටිමු |
| `contact.title` | Let's talk. | අපි කතා කරමු. |
| `contact.titleAccent` | We're listening. | අපි සවන් දෙමු. |
| `contact.text` | A question about a job, joining as a professional or something else entirely? Send us a message and our team will get back to you. | වැඩක් ගැන, වෘත්තිකයෙකු ලෙස එක්වීම ගැන හෝ සම්පූර්ණයෙන්ම වෙනත් දෙයක් ගැන ප්‍රශ්නයක්ද? අපට පණිවිඩයක් එවන්න, අපගේ කණ්ඩායම ඔබට පිළිතුරු දෙනු ඇත. |
| `contact.email` | Email | විද්‍යුත් තැපෑල |
| `contact.phone` | Phone | දුරකථනය |
| `contact.hours` | Hours | වේලාවන් |
| `contact.helpTitle` | You might find your answer here | ඔබේ පිළිතුර මෙහි තිබිය හැක |
| `contact.help[0].title` | New to FixIT? | FixIT වෙත අලුත්ද? |
| `contact.help[0].description` | See how posting a job and choosing a professional works. | වැඩක් පළ කිරීම සහ වෘත්තිකයෙකු තෝරා ගැනීම සිදු වන ආකාරය බලන්න. |
| `contact.help[1].title` | Already working with a professional? | දැනටමත් වෘත්තිකයෙකු සමඟ වැඩ කරනවාද? |
| `contact.help[1].description` | Messages and updates for your job are in My jobs. | ඔබේ වැඩයේ පණිවිඩ සහ යාවත්කාලීන 'මගේ වැඩ' තුළ ඇත. |
| `contact.help[2].title` | Want to join as a professional? | වෘත්තිකයෙකු ලෙස එක්වීමට කැමතිද? |
| `contact.help[2].description` | Find out how to create your profile and start quoting. | ඔබේ පැතිකඩ සාදා මිල ගණන් දීම ආරම්භ කරන ආකාරය දැනගන්න. |
| `contact.form.title` | Send us a message | අපට පණිවිඩයක් එවන්න |
| `contact.form.intro` | Fields are required unless marked optional. | 'අත්‍යවශ්‍ය නොවේ' ලෙස සලකුණු නොකළ සියලු ක්ෂේත්‍ර අවශ්‍යයි. |
| `contact.form.name` | Full name | සම්පූර්ණ නම |
| `contact.form.email` | Email address | විද්‍යුත් තැපැල් ලිපිනය |
| `contact.form.phone` | Phone number | දුරකථන අංකය |
| `contact.form.topic` | What's this about? | මෙය කුමක් ගැනද? |
| `contact.form.message` | Your message | ඔබේ පණිවිඩය |
| `contact.form.messagePlaceholder` | How can we help? If it's about a job, tell us what's happening. | අපට උදව් කළ හැක්කේ කෙසේද? වැඩක් ගැන නම්, සිදු වන්නේ කුමක්දැයි කියන්න. |
| `contact.form.failed` | We couldn't send your message just now. Please check your connection and try again. | මේ මොහොතේ ඔබේ පණිවිඩය යැවිය නොහැකි විය. කරුණාකර ඔබේ සම්බන්ධතාව පරීක්ෂා කර නැවත උත්සාහ කරන්න. |
| `contact.form.privacy` | We only use your details to reply to you. | අපි ඔබේ විස්තර භාවිතා කරන්නේ ඔබට පිළිතුරු දීමට පමණි. |
| `contact.form.sending` | Sending… | යවමින්… |
| `contact.form.send` | Send message | පණිවිඩය යවන්න |
| `contact.form.thanks` | Thanks, {name}. Your message is on its way. | ස්තූතියි, {name}. ඔබේ පණිවිඩය යවා ඇත. |
| `contact.form.replyTo` | Our team will reply to {email}. | අපගේ කණ්ඩායම {email} වෙත පිළිතුරු දෙනු ඇත. |
| `contact.form.another` | Send another message | තවත් පණිවිඩයක් යවන්න |
| `contact.form.topics.General question` | General question | සාමාන්‍ය ප්‍රශ්නයක් |
| `contact.form.topics.Help with a job` | Help with a job | වැඩකට උදව් |
| `contact.form.topics.Joining as a professional` | Joining as a professional | වෘත්තිකයෙකු ලෙස එක්වීම |
| `contact.form.topics.Report a problem` | Report a problem | ගැටලුවක් වාර්තා කරන්න |
| `contact.form.topics.Partnerships` | Partnerships | හවුල්කාරිත්ව |
| `contact.form.errors.name` | Please enter your name. | කරුණාකර ඔබේ නම ඇතුළත් කරන්න. |
| `contact.form.errors.email` | Please enter your email address. | කරුණාකර ඔබේ විද්‍යුත් තැපැල් ලිපිනය ඇතුළත් කරන්න. |
| `contact.form.errors.emailInvalid` | Please enter a valid email address, like name@example.com. | කරුණාකර වලංගු විද්‍යුත් තැපැල් ලිපිනයක් ඇතුළත් කරන්න, උදා. name@example.com. |
| `contact.form.errors.phone` | Please enter a valid phone number, like 077 123 4567. | කරුණාකර වලංගු දුරකථන අංකයක් ඇතුළත් කරන්න, උදා. 077 123 4567. |
| `contact.form.errors.topic` | Please choose what your message is about. | කරුණාකර ඔබේ පණිවිඩය කුමක් ගැනදැයි තෝරන්න. |
| `contact.form.errors.message` | Please tell us a little more (at least {min} characters). | කරුණාකර තව ටිකක් කියන්න (අවම වශයෙන් අකුරු {min}ක්). |

## labels

| Key | English | Sinhala |
| --- | --- | --- |
| `labels.weekdays.monday` | Monday | සඳුදා |
| `labels.weekdays.tuesday` | Tuesday | අඟහරුවාදා |
| `labels.weekdays.wednesday` | Wednesday | බදාදා |
| `labels.weekdays.thursday` | Thursday | බ්‍රහස්පතින්දා |
| `labels.weekdays.friday` | Friday | සිකුරාදා |
| `labels.weekdays.saturday` | Saturday | සෙනසුරාදා |
| `labels.weekdays.sunday` | Sunday | ඉරිදා |
| `labels.weekdaysShort.monday` | Mon | සඳු |
| `labels.weekdaysShort.tuesday` | Tue | අඟ |
| `labels.weekdaysShort.wednesday` | Wed | බදා |
| `labels.weekdaysShort.thursday` | Thu | බ්‍රහ |
| `labels.weekdaysShort.friday` | Fri | සිකු |
| `labels.weekdaysShort.saturday` | Sat | සෙන |
| `labels.weekdaysShort.sunday` | Sun | ඉරි |
| `labels.workType.full_time` | Full-time | පූර්ණ කාලීන |
| `labels.workType.part_time` | Part-time | අර්ධ කාලීන |
| `labels.verification.not_submitted` | Documents needed | ලේඛන අවශ්‍යයි |
| `labels.verification.pending` | Waiting for review | සමාලෝචනය සඳහා රැඳී ඇත |
| `labels.verification.verified` | Verified | තහවුරු කළා |
| `labels.verification.rejected` | Not approved | අනුමත නොවීය |
| `labels.verification.needs_more_info` | More information needed | තවත් තොරතුරු අවශ්‍යයි |
| `labels.document.nic` | NIC copy | NIC පිටපත |
| `labels.document.qualification` | Qualification | සුදුසුකම |
| `labels.document.br` | Business registration | ව්‍යාපාර ලියාපදිංචිය |
| `labels.document.company_profile` | Company document | සමාගම් ලේඛනය |
| `labels.document.experience` | Proof of experience | පළපුරුද්දේ සාක්ෂි |
| `labels.duration.few_hours` | A few hours | පැය කිහිපයක් |
| `labels.duration.one_day` | About a day | දවසක් පමණ |
| `labels.duration.few_days` | 2–3 days | දින 2–3 |
| `labels.duration.one_week` | About a week | සතියක් පමණ |
| `labels.duration.few_weeks` | 2–4 weeks | සති 2–4 |
| `labels.duration.over_month` | Over a month | මාසයකට වැඩි |
| `labels.duration.not_sure` | Not sure | විශ්වාස නැත |
| `labels.schedule.fixed` | Must start that day | එදිනම ආරම්භ කළ යුතුයි |
| `labels.schedule.flexible` | Flexible | නම්‍යශීලී |
| `labels.budgetType.fixed` | Fixed amount | ස්ථාවර මුදලක් |
| `labels.budgetType.range` | A range | පරාසයක් |
| `labels.budgetType.negotiable` | Negotiable | සාකච්ඡා කළ හැක |
| `labels.budgetType.not_specified` | Not sure yet | තවම විශ්වාස නැත |
| `labels.status.open` | Open | විවෘතයි |
| `labels.status.applications_received` | Quotations received | මිල ගණන් ලැබී ඇත |
| `labels.status.awaiting_confirmation` | Awaiting confirmation | තහවුරු කිරීම බලාපොරොත්තුවෙන් |
| `labels.status.assigned` | Assigned | පවරා ඇත |
| `labels.status.scheduled` | Scheduled | කාලසටහන් කළා |
| `labels.status.in_progress` | In progress | සිදු වෙමින් පවතී |
| `labels.status.awaiting_inspection` | Awaiting inspection | පරීක්ෂාව බලාපොරොත්තුවෙන් |
| `labels.status.revision_requested` | Revision requested | සංශෝධනයක් ඉල්ලා ඇත |
| `labels.status.completed` | Completed | නිම කළා |
| `labels.status.disputed` | Disputed | පැමිණිලි කර ඇත |
| `labels.status.cancelled` | Cancelled | අවලංගු කළා |
| `labels.budget.fixed` | Fixed | ස්ථාවර |
| `labels.budget.range` | A range | පරාසයක් |
| `labels.budget.rangeAmount` | {min} – {max} | {min} – {max} |
| `labels.budget.negotiable` | Negotiable | සාකච්ඡා කළ හැක |
| `labels.budget.negotiableAmount` | {amount}, negotiable | {amount}, සාකච්ඡා කළ හැක |
| `labels.budget.open` | Open to quotes | මිල ගණන් සඳහා විවෘතයි |
| `labels.posted.today` | today | අද |
| `labels.posted.yesterday` | yesterday | ඊයේ |
| `labels.posted.daysAgo.one` | {count} day ago | දින {count}කට පෙර |
| `labels.posted.daysAgo.other` | {count} days ago | දින {count}කට පෙර |
| `labels.loadFailed` | We couldn't load this just now. Please check your connection and try again. | මේ මොහොතේ මෙය පූරණය කළ නොහැකි විය. කරුණාකර ඔබේ සම්බන්ධතාව පරීක්ෂා කර නැවත උත්සාහ කරන්න. |
| `labels.saveFailed` | We couldn't save this just now. Please check your connection and try again. | මේ මොහොතේ මෙය සුරැකිය නොහැකි විය. කරුණාකර ඔබේ සම්බන්ධතාව පරීක්ෂා කර නැවත උත්සාහ කරන්න. |

## jobs

| Key | English | Sinhala |
| --- | --- | --- |
| `jobs.card.youQuoted` | You quoted | ඔබ මිල දුන්නා |
| `jobs.card.from` | From {date} | {date} සිට |
| `jobs.card.posted` | Posted {when} | පළ කළේ {when} |
| `jobs.card.quotations.one` | {count} quotation | මිල ගණන් {count} |
| `jobs.card.quotations.other` | {count} quotations | මිල ගණන් {count} |
| `jobs.card.photos.one` | {count} photo | ඡායාරූප {count} |
| `jobs.card.photos.other` | {count} photos | ඡායාරූප {count} |
| `jobs.card.pdfs.one` | {count} PDF | PDF {count} |
| `jobs.card.pdfs.other` | {count} PDFs | PDF {count} |
| `jobs.card.voiceNote` | Voice note | හඬ සටහන |
| `jobs.card.place` | {city}, {district} | {city}, {district} |
| `jobs.gate.myJobsTitle` | Log in to see your jobs | ඔබේ වැඩ බැලීමට ඇතුළු වන්න |
| `jobs.gate.myJobsText` | Your jobs and the quotations for them are here once you log in. | ඔබ ඇතුළු වූ පසු ඔබේ වැඩ සහ ඒවාට ලැබුණු මිල ගණන් මෙහි ඇත. |
| `jobs.gate.customersOnly` | This page is for customers | මෙම පිටුව පාරිභෝගිකයින් සඳහායි |
| `jobs.gate.customersOnlyText` | Professionals find work on the Find Jobs page. | වෘත්තිකයින් වැඩ සොයන්නේ 'වැඩ සොයන්න' පිටුවෙනි. |
| `jobs.gate.findJobs` | Find jobs | වැඩ සොයන්න |
| `jobs.gate.findTitle` | Log in to find jobs | වැඩ සොයීමට ඇතුළු වන්න |
| `jobs.gate.findText` | Open jobs are shown to FixIT professionals. Log in, or sign up as a professional. | විවෘත වැඩ පෙන්වන්නේ FixIT වෘත්තිකයින්ටයි. ඇතුළු වන්න, නැතහොත් වෘත්තිකයෙකු ලෙස ලියාපදිංචි වන්න. |
| `jobs.gate.professionalsOnly` | This page is for professionals | මෙම පිටුව වෘත්තිකයින් සඳහායි |
| `jobs.gate.professionalsOnlyText` | Customers see their own jobs and quotations on My Jobs. | පාරිභෝගිකයින් තම වැඩ සහ මිල ගණන් 'මගේ වැඩ' තුළ දකිනවා. |
| `jobs.gate.goToMyJobs` | Go to my jobs | මගේ වැඩ වෙත යන්න |
| `jobs.gate.postTitle` | Log in to post a job | වැඩක් පළ කිරීමට ඇතුළු වන්න |
| `jobs.gate.postText` | Posting is free. Log in, or create a customer account in a minute. | පළ කිරීම නොමිලේ. ඇතුළු වන්න, නැතහොත් විනාඩියකින් පාරිභෝගික ගිණුමක් සාදන්න. |
| `jobs.gate.postedByCustomers` | Jobs are posted by customers | වැඩ පළ කරන්නේ පාරිභෝගිකයින් |
| `jobs.gate.findInstead` | Find jobs instead | ඒ වෙනුවට වැඩ සොයන්න |
| `jobs.gate.postedByCustomersText` | You're logged in with a professional or admin account. To post a job, log in with a customer account. | ඔබ ඇතුළු වී ඇත්තේ වෘත්තිකයෙකුගේ හෝ පරිපාලකයෙකුගේ ගිණුමකිනි. වැඩක් පළ කිරීමට පාරිභෝගික ගිණුමකින් ඇතුළු වන්න. |
| `jobs.gate.editTitle` | Log in to edit your job | ඔබේ වැඩය සංස්කරණය කිරීමට ඇතුළු වන්න |
| `jobs.gate.ownerOnly` | Only the customer who posted a job can change it. | වැඩයක් වෙනස් කළ හැක්කේ එය පළ කළ පාරිභෝගිකයාට පමණි. |
| `jobs.my.title` | My jobs | මගේ වැඩ |
| `jobs.my.intro` | The jobs you've posted. | ඔබ පළ කළ වැඩ. |
| `jobs.my.post` | Post a job | වැඩක් පළ කරන්න |
| `jobs.my.tabs` | Which jobs | කුමන වැඩද |
| `jobs.my.active` | Active | සක්‍රිය |
| `jobs.my.past` | Completed & cancelled | නිම කළ සහ අවලංගු කළ |
| `jobs.my.emptyTitle` | No jobs yet | තවම වැඩ නැත |
| `jobs.my.emptyText` | Post a job and professionals near you will send their quotations. | වැඩක් පළ කරන්න, ඔබ අසල වෘත්තිකයින් ඔවුන්ගේ මිල ගණන් එවනු ඇත. |
| `jobs.my.pastEmpty` | Completed and cancelled jobs will show here. | නිම කළ සහ අවලංගු කළ වැඩ මෙහි පෙන්වනු ඇත. |
| `jobs.dashboard.yourJobs` | Your jobs | ඔබේ වැඩ |
| `jobs.dashboard.allMyJobs` | All my jobs | මගේ සියලු වැඩ |
| `jobs.dashboard.jobsFailed` | We couldn't load your jobs just now. | මේ මොහොතේ ඔබේ වැඩ පූරණය කළ නොහැකි විය. |
| `jobs.dashboard.noActive` | No active jobs. Post one and professionals near you will send quotations. | සක්‍රිය වැඩ නැත. එකක් පළ කරන්න, ඔබ අසල වෘත්තිකයින් මිල ගණන් එවනු ඇත. |
| `jobs.dashboard.newJobs` | New jobs for you | ඔබට නව වැඩ |
| `jobs.dashboard.noOpen` | No open jobs in your types of work and districts right now. Try Find jobs to see them all. | මේ වන විට ඔබේ වැඩ වර්ග සහ දිස්ත්‍රික්කවල විවෘත වැඩ නැත. සියල්ල බැලීමට 'වැඩ සොයන්න' උත්සාහ කරන්න. |
| `jobs.dashboard.yourQuotations` | Your quotations | ඔබේ මිල ගණන් |
| `jobs.dashboard.allQuotations` | All my quotations | මගේ සියලු මිල ගණන් |
| `jobs.dashboard.quotationsFailed` | We couldn't load your quotations just now. | මේ මොහොතේ ඔබේ මිල ගණන් පූරණය කළ නොහැකි විය. |
| `jobs.dashboard.noQuotations` | No quotations waiting. Find a job below and send your price. | බලාපොරොත්තුවෙන් සිටින මිල ගණන් නැත. පහතින් වැඩක් සොයා ඔබේ මිල යවන්න. |
| `jobs.find.title` | Find jobs | වැඩ සොයන්න |
| `jobs.find.intro` | Open jobs from customers. You see the general area; the address is shared once a job is confirmed. | පාරිභෝගිකයින්ගේ විවෘත වැඩ. ඔබට පෙනෙන්නේ පොදු ප්‍රදේශය පමණි; වැඩය තහවුරු කළ පසු ලිපිනය ලැබේ. |
| `jobs.find.filters` | Filters | පෙරහන් |
| `jobs.find.onlyMine` | Only jobs in my work and districts | මගේ වැඩ සහ දිස්ත්‍රික්කවල වැඩ පමණි |
| `jobs.find.typeOfWork` | Type of work | වැඩ වර්ගය |
| `jobs.find.district` | District | දිස්ත්‍රික්කය |
| `jobs.find.minBudget` | Budget of at least | අවම අයවැය |
| `jobs.find.anyBudget` | Any budget | ඕනෑම අයවැයක් |
| `jobs.find.sortBy` | Sort by | පිළිවෙළ |
| `jobs.find.newest` | Newest first | අලුත්ම ඒවා මුලින් |
| `jobs.find.soonest` | Starting soonest | ඉක්මනින්ම ආරම්භ වන |
| `jobs.find.highest` | Highest budget | වැඩිම අයවැය |
| `jobs.find.searchLabel` | Search jobs | වැඩ සොයන්න |
| `jobs.find.placeholder` | Search, like 'leaking tap' or 'Kandy' | සොයන්න, උදා. 'කාන්දු වන ටැප්' හෝ 'මහනුවර' |
| `jobs.find.count.one` | {count} open job | විවෘත වැඩ {count} |
| `jobs.find.count.other` | {count} open jobs | විවෘත වැඩ {count} |
| `jobs.find.noneTitle` | No jobs found | වැඩ හමු නොවීය |
| `jobs.find.noneMine` | No open jobs match your types of work and districts right now. | මේ වන විට ඔබේ වැඩ වර්ග සහ දිස්ත්‍රික්කවලට ගැළපෙන විවෘත වැඩ නැත. |
| `jobs.find.noneAll` | Try other words, or fewer filters. | වෙනත් වචන හෝ අඩු පෙරහන් උත්සාහ කරන්න. |
| `jobs.find.showAll` | Show all open jobs | සියලු විවෘත වැඩ පෙන්වන්න |
| `jobs.edit.notFound` | We couldn't find this job | මෙම වැඩය හමු නොවීය |
| `jobs.edit.lockedTitle` | This job can't be changed now | මෙම වැඩය දැන් වෙනස් කළ නොහැක |
| `jobs.edit.backToJob` | Back to the job | වැඩය වෙත ආපසු |
| `jobs.edit.cancelled` | It's cancelled. | එය අවලංගු කර ඇත. |
| `jobs.edit.responded` | Professionals have already responded to it. | වෘත්තිකයින් දැනටමත් එයට ප්‍රතිචාර දක්වා ඇත. |
| `jobs.form.steps[0].label` | The job | වැඩය |
| `jobs.form.steps[0].title` | What needs doing? | කළ යුත්තේ කුමක්ද? |
| `jobs.form.steps[0].description` | A clear title and description help professionals quote accurately. | පැහැදිලි මාතෘකාවක් සහ විස්තරයක් වෘත්තිකයින්ට නිවැරදිව මිල දීමට උදව් වේ. |
| `jobs.form.steps[1].label` | Where | කොහේද |
| `jobs.form.steps[1].title` | Where is the job? | වැඩය කොහේද? |
| `jobs.form.steps[1].description` | Professionals see only the general area until you both confirm. | ඔබ දෙදෙනාම තහවුරු කරන තුරු වෘත්තිකයින්ට පෙනෙන්නේ පොදු ප්‍රදේශය පමණි. |
| `jobs.form.steps[2].label` | When | කවදාද |
| `jobs.form.steps[2].title` | When should it happen? | එය සිදු විය යුත්තේ කවදාද? |
| `jobs.form.steps[2].description` | Tell professionals when to start and what the job needs. | ආරම්භ කළ යුත්තේ කවදාද සහ වැඩයට අවශ්‍ය දේ වෘත්තිකයින්ට කියන්න. |
| `jobs.form.steps[3].label` | Budget & files | අයවැය සහ ගොනු |
| `jobs.form.steps[3].title` | Budget and photos | අයවැය සහ ඡායාරූප |
| `jobs.form.steps[3].description` | Both are optional, but photos get you better quotations. | දෙකම අත්‍යවශ්‍ය නොවේ, නමුත් ඡායාරූප නිසා වඩා හොඳ මිල ගණන් ලැබේ. |
| `jobs.form.step` | Step {number} of {total} | පියවර {number} / {total} |
| `jobs.form.asideEdit` | Edit your job | ඔබේ වැඩය සංස්කරණය කරන්න |
| `jobs.form.asidePost` | Post a job | වැඩක් පළ කරන්න |
| `jobs.form.asideTitle` | Get quotations from trusted professionals. | විශ්වාසවන්ත වෘත්තිකයින්ගෙන් මිල ගණන් ලබා ගන්න. |
| `jobs.form.asidePoints[0]` | Free to post, no obligation | පළ කිරීම නොමිලේ, කිසිදු බැඳීමක් නැත |
| `jobs.form.asidePoints[1]` | Compare private quotations side by side | පෞද්ගලික මිල ගණන් එක පෙළට සසඳන්න |
| `jobs.form.asidePoints[2]` | Your address stays private until you confirm | ඔබ තහවුරු කරන තුරු ඔබේ ලිපිනය පෞද්ගලිකව පවතී |
| `jobs.form.saveFailed` | We couldn't save your changes. Please try again. | ඔබේ වෙනස්කම් සුරැකිය නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `jobs.form.postFailed` | We couldn't post your job. Please try again. | ඔබේ වැඩය පළ කළ නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `jobs.form.posting` | Posting… | පළ කරමින්… |
| `jobs.form.postMyJob` | Post my job | මගේ වැඩය පළ කරන්න |
| `jobs.form.typeOfWork` | Type of work | වැඩ වර්ගය |
| `jobs.form.kind` | What kind of job? | කුමන ආකාරයේ වැඩක්ද? |
| `jobs.form.kindPlaceholder` | Like {job} | උදා. {job} |
| `jobs.form.kindPlaceholderAny` | Like a repair or an installation | උදා. අලුත්වැඩියාවක් හෝ සවි කිරීමක් |
| `jobs.form.commonJobs` | Common jobs | සුලභ වැඩ |
| `jobs.form.title` | Job title | වැඩයේ මාතෘකාව |
| `jobs.form.titlePlaceholder` | Like: Fix a leaking kitchen sink | උදා: කාන්දු වන කුස්සියේ සින්ක් එක සකස් කිරීම |
| `jobs.form.description` | Describe the job | වැඩය විස්තර කරන්න |
| `jobs.form.descriptionHint` | What's wrong or what you need, and anything a professional should know. At least {min} characters. | වැරදි දේ හෝ ඔබට අවශ්‍ය දේ, සහ වෘත්තිකයෙකු දැනගත යුතු ඕනෑම දෙයක්. අවම වශයෙන් අකුරු {min}ක්. |
| `jobs.form.descriptionPlaceholder` | The pipe under the kitchen sink leaks whenever the tap is on… | ටැප් එක විවෘත කරන සෑම විටම කුස්සියේ සින්ක් එක යට පයිප්පය කාන්දු වෙනවා… |
| `jobs.form.province` | Province | පළාත |
| `jobs.form.district` | District | දිස්ත්‍රික්කය |
| `jobs.form.provinceFirst` | Choose a province first | මුලින් පළාතක් තෝරන්න |
| `jobs.form.city` | City or town | නගරය |
| `jobs.form.cityPlaceholder` | Like Peradeniya | උදා. පේරාදෙණිය |
| `jobs.form.area` | Describe the area | ප්‍රදේශය විස්තර කරන්න |
| `jobs.form.areaHint` | A landmark or neighbourhood, like 'near the university'. Not your house number or street. | සලකුණක් හෝ අසල්වැසි ප්‍රදේශයක්, උදා. 'විශ්වවිද්‍යාලය අසල'. ඔබේ නිවසේ අංකය හෝ වීථිය නොවේ. |
| `jobs.form.private` | Your exact address and phone number are shared only with the professional you choose, after you both confirm the job. | ඔබේ නිශ්චිත ලිපිනය සහ දුරකථන අංකය බෙදා ගන්නේ ඔබ දෙදෙනාම වැඩය තහවුරු කළ පසු, ඔබ තෝරන වෘත්තිකයා සමඟ පමණි. |
| `jobs.form.startDate` | Preferred start date | කැමති ආරම්භක දිනය |
| `jobs.form.startTime` | Preferred time | කැමති වේලාව |
| `jobs.form.dateFixed` | Is the date fixed? | දිනය ස්ථාවරද? |
| `jobs.form.flexible` | Flexible, a few days either way is fine | නම්‍යශීලී, දින කිහිපයක් ඉදිරියට හෝ පසුපසට කමක් නැත |
| `jobs.form.fixed` | Fixed, it must start that day | ස්ථාවර, එදිනම ආරම්භ කළ යුතුයි |
| `jobs.form.duration` | How long might it take? | කොපමණ කාලයක් ගත විය හැකිද? |
| `jobs.form.workers` | How many workers are needed? | සේවකයින් කී දෙනෙක් අවශ්‍යද? |
| `jobs.form.skills` | Skills needed | අවශ්‍ය කුසලතා |
| `jobs.form.skillsPlaceholder` | Like tiling, or a licensed electrician | උදා. ටයිල් ඇල්ලීම, හෝ බලපත්‍රලාභී විදුලි කාර්මිකයෙක් |
| `jobs.form.tools` | Tools or materials | උපකරණ හෝ ද්‍රව්‍ය |
| `jobs.form.toolsPlaceholder` | Like 'I have the tiles; bring your own tools' | උදා. 'ටයිල් මා ළඟ ඇත; ඔබේ උපකරණ රැගෙන එන්න' |
| `jobs.form.extra` | Anything else? | වෙනත් යමක්? |
| `jobs.form.extraPlaceholder` | Parking, pets, the best time to call… | වාහන නැවැත්වීම, සුරතල් සතුන්, ඇමතීමට හොඳම වේලාව… |
| `jobs.form.budget` | Your budget | ඔබේ අයවැය |
| `jobs.form.budgetHint` | In Sri Lankan rupees. Professionals quote their own price either way. | ශ්‍රී ලංකා රුපියල්වලින්. කෙසේ වෙතත් වෘත්තිකයින් තමන්ගේම මිල දෙනවා. |
| `jobs.form.amount` | Amount (LKR) | මුදල (රු.) |
| `jobs.form.around` | Around (LKR) | ආසන්න වශයෙන් (රු.) |
| `jobs.form.from` | From (LKR) | සිට (රු.) |
| `jobs.form.to` | To (LKR) | දක්වා (රු.) |
| `jobs.form.filesOnJobPage` | You can add or remove photos, documents and the voice note on the job's page. | ඡායාරූප, ලේඛන සහ හඬ සටහන එක් කිරීමට හෝ ඉවත් කිරීමට වැඩයේ පිටුවට යන්න. |
| `jobs.form.photos` | Photos | ඡායාරූප |
| `jobs.form.photosHint` | Up to {max} photos of the problem or the space. JPG, PNG or WebP. | ගැටලුවේ හෝ ස්ථානයේ ඡායාරූප {max}ක් දක්වා. JPG, PNG හෝ WebP. |
| `jobs.form.documents` | Documents | ලේඛන |
| `jobs.form.documentsHint` | Plans, quotes or lists, up to {max} PDFs. | සැලසුම්, මිල ගණන් හෝ ලැයිස්තු, PDF {max}ක් දක්වා. |
| `jobs.form.voiceNote` | Voice note | හඬ සටහන |
| `jobs.form.voiceNoteHint` | Easier to say than to type? Describe the job in your own words. | ටයිප් කරනවාට වඩා කීම පහසුද? ඔබේම වචනවලින් වැඩය විස්තර කරන්න. |
| `jobs.form.filesPrivate` | Only professionals who can see your job can open these files. | මෙම ගොනු විවෘත කළ හැක්කේ ඔබේ වැඩය දැකිය හැකි වෘත්තිකයින්ට පමණි. |
| `jobs.form.errors.amount` | Enter an amount. | මුදලක් ඇතුළත් කරන්න. |
| `jobs.form.errors.wholeRupees` | Enter whole rupees, like 15000. | සම්පූර්ණ රුපියල් ඇතුළත් කරන්න, උදා. 15000. |
| `jobs.form.errors.atLeast` | Enter at least {amount}. | අවම වශයෙන් {amount} ඇතුළත් කරන්න. |
| `jobs.form.errors.tooLarge` | That amount is too large. | එම මුදල වැඩියි. |
| `jobs.form.errors.category` | Choose the type of work. | වැඩ වර්ගය තෝරන්න. |
| `jobs.form.errors.min` | Write at least {min} characters. | අවම වශයෙන් අකුරු {min}ක් ලියන්න. |
| `jobs.form.errors.max` | Keep it under {max} characters. | අකුරු {max}කට අඩුවෙන් තබන්න. |
| `jobs.form.errors.province` | Choose a province. | පළාතක් තෝරන්න. |
| `jobs.form.errors.district` | Choose a district. | දිස්ත්‍රික්කයක් තෝරන්න. |
| `jobs.form.errors.city` | Enter the city or town. | නගරය ඇතුළත් කරන්න. |
| `jobs.form.errors.date` | Choose a date. | දිනයක් තෝරන්න. |
| `jobs.form.errors.datePast` | Choose today or a later date. | අද හෝ පසු දිනයක් තෝරන්න. |
| `jobs.form.errors.chooseOne` | Choose one. | එකක් තෝරන්න. |
| `jobs.form.errors.duration` | Choose how long it may take. | ගත විය හැකි කාලය තෝරන්න. |
| `jobs.form.errors.workers` | Enter a number from 1 to 20. | 1 සිට 20 දක්වා අංකයක් ඇතුළත් කරන්න. |
| `jobs.form.errors.maxBelowMin` | Must be more than the lowest amount. | අඩුම මුදලට වඩා වැඩි විය යුතුයි. |
| `jobs.detail.loggedOutTitle` | Log in to see this job | මෙම වැඩය බැලීමට ඇතුළු වන්න |
| `jobs.detail.loggedOutText` | Jobs are shown to the customer who posted them and to FixIT professionals. | වැඩ පෙන්වන්නේ ඒවා පළ කළ පාරිභෝගිකයාට සහ FixIT වෘත්තිකයින්ටයි. |
| `jobs.detail.notFoundText` | It may have been cancelled, or it's no longer taking quotations. | එය අවලංගු කර තිබිය හැක, නැතහොත් තවදුරටත් මිල ගණන් භාර නොගනී. |
| `jobs.detail.findOther` | Find other jobs | වෙනත් වැඩ සොයන්න |
| `jobs.detail.removeFailed` | We couldn't remove that file. Please try again. | එම ගොනුව ඉවත් කළ නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `jobs.detail.back` | Back | ආපසු |
| `jobs.detail.place` | {city}, {district} District | {city}, {district} දිස්ත්‍රික්කය |
| `jobs.detail.posted` | Posted {when} | පළ කළේ {when} |
| `jobs.detail.postedBy` | Posted {when} by {name} | {name} විසින් {when} පළ කළා |
| `jobs.detail.about` | About the job | වැඩය ගැන |
| `jobs.detail.voiceNote` | Voice note | හඬ සටහන |
| `jobs.detail.photos` | Photos ({count}) | ඡායාරූප ({count}) |
| `jobs.detail.photoAlt` | Job photo | වැඩයේ ඡායාරූපය |
| `jobs.detail.documents` | Documents | ලේඛන |
| `jobs.detail.document` | Document | ලේඛනය |
| `jobs.detail.details` | Details | විස්තර |
| `jobs.detail.budget` | Budget | අයවැය |
| `jobs.detail.preferredStart` | Preferred start | කැමති ආරම්භය |
| `jobs.detail.startAt` | {date}, {time} | {date}, {time} |
| `jobs.detail.date` | Date | දිනය |
| `jobs.detail.expectedTime` | Expected time | අපේක්ෂිත කාලය |
| `jobs.detail.workersNeeded` | Workers needed | අවශ්‍ය සේවකයින් |
| `jobs.detail.people.one` | {count} person | {count} දෙනෙක් |
| `jobs.detail.people.other` | {count} people | {count} දෙනෙක් |
| `jobs.detail.area` | Area | ප්‍රදේශය |
| `jobs.detail.skills` | Skills needed | අවශ්‍ය කුසලතා |
| `jobs.detail.tools` | Tools or materials | උපකරණ හෝ ද්‍රව්‍ය |
| `jobs.detail.extra` | Anything else | වෙනත් දේ |
| `jobs.detail.adminView` | Admin view | පරිපාලක දසුන |
| `jobs.detail.adminText` | You're seeing this job as an admin. | ඔබ මෙම වැඩය බලන්නේ පරිපාලකයෙකු ලෙසයි. |
| `jobs.detail.adminCancelled` | It was cancelled: “{reason}”. | එය අවලංගු කළා: “{reason}”. |
| `jobs.detail.seeQuotations` | See quotations ({count} in the running) | මිල ගණන් බලන්න (තරගයේ {count}ක්) |
| `jobs.detail.seeConfirmation` | See the confirmation | තහවුරු කිරීම බලන්න |
| `jobs.detail.workerPrivacy` | The customer's exact address and phone number are shared only after you both confirm the job. | පාරිභෝගිකයාගේ නිශ්චිත ලිපිනය සහ දුරකථන අංකය බෙදා ගන්නේ ඔබ දෙදෙනාම වැඩය තහවුරු කළ පසු පමණි. |
| `jobs.detail.cancelledTitle` | Cancelled | අවලංගු කළා |
| `jobs.detail.youCancelled` | You cancelled this job. Professionals can no longer see it. | ඔබ මෙම වැඩය අවලංගු කළා. වෘත්තිකයින්ට එය තවදුරටත් නොපෙනේ. |
| `jobs.detail.youCancelledOn` | You cancelled this job on {date}. Professionals can no longer see it. | ඔබ {date} දින මෙම වැඩය අවලංගු කළා. වෘත්තිකයින්ට එය තවදුරටත් නොපෙනේ. |
| `jobs.detail.reason` | Reason: {reason} | හේතුව: {reason} |
| `jobs.detail.postNew` | Post a new job | නව වැඩක් පළ කරන්න |
| `jobs.detail.yourJob` | Your job | ඔබේ වැඩය |
| `jobs.detail.editDetails` | Edit details | විස්තර සංස්කරණය කරන්න |
| `jobs.detail.ownerPrivacy` | Professionals see only the general area. Your address and phone number are shared with the one you choose, after you both confirm. | වෘත්තිකයින්ට පෙනෙන්නේ පොදු ප්‍රදේශය පමණි. ඔබ දෙදෙනාම තහවුරු කළ පසු, ඔබේ ලිපිනය සහ දුරකථන අංකය ඔබ තෝරන කෙනා සමඟ බෙදා ගැනේ. |
| `jobs.detail.notAdded` | Not added: {reasons}. | එක් නොකළා: {reasons}. |
| `jobs.detail.addFailed` | We couldn't add those files. Please try again. | එම ගොනු එක් කළ නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `jobs.detail.addFiles` | Add files | ගොනු එක් කරන්න |
| `jobs.detail.addCount.one` | Add {count} file | ගොනු {count}ක් එක් කරන්න |
| `jobs.detail.addCount.other` | Add {count} files | ගොනු {count}ක් එක් කරන්න |
| `jobs.detail.cancelFailed` | We couldn't cancel this job. Please try again. | මෙම වැඩය අවලංගු කළ නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `jobs.detail.cancelJob` | Cancel this job | මෙම වැඩය අවලංගු කරන්න |
| `jobs.detail.cancelTitle` | Cancel this job? | මෙම වැඩය අවලංගු කරනවාද? |
| `jobs.detail.cancelText` | Professionals will no longer see it. You can't undo this, but you can post it again. | වෘත්තිකයින්ට එය තවදුරටත් නොපෙනේ. ඔබට මෙය ආපසු හැරවිය නොහැක, නමුත් නැවත පළ කළ හැක. |
| `jobs.detail.cancelWhy` | Why are you cancelling? | ඔබ අවලංගු කරන්නේ ඇයි? |
| `jobs.detail.cancelling` | Cancelling… | අවලංගු කරමින්… |
| `jobs.detail.confirmCancel` | Yes, cancel the job | ඔව්, වැඩය අවලංගු කරන්න |
| `jobs.detail.keep` | Keep the job | වැඩය තබා ගන්න |
| `jobs.detail.fixitCancelled` | The FixIT team cancelled this job. | FixIT කණ්ඩායම මෙම වැඩය අවලංගු කළා. |
| `jobs.detail.fixitCancelledOn` | The FixIT team cancelled this job on {date}. | FixIT කණ්ඩායම {date} දින මෙම වැඩය අවලංගු කළා. |
| `jobs.detail.adminManage` | Manage this job | මෙම වැඩය කළමනාකරණය කරන්න |

## files

| Key | English | Sinhala |
| --- | --- | --- |
| `files.photosLeftOut` | Some files were left out: photos must be JPG, PNG or WebP, up to {mb} MB each. | සමහර ගොනු ඉවත් කළා: ඡායාරූප JPG, PNG හෝ WebP විය යුතු අතර, එකක් MB {mb} දක්වා විය යුතුයි. |
| `files.photosLimit` | A job can have at most {max} photos. | වැඩයකට උපරිම ඡායාරූප {max}ක් තිබිය හැක. |
| `files.addMorePhotos` | Add more photos | තවත් ඡායාරූප එක් කරන්න |
| `files.choosePhotos` | Choose photos | ඡායාරූප තෝරන්න |
| `files.docsLeftOut` | Some files were left out: documents must be PDFs of up to {mb} MB. | සමහර ගොනු ඉවත් කළා: ලේඛන MB {mb} දක්වා වූ PDF විය යුතුයි. |
| `files.docsLimit` | A job can have at most {max} documents. | වැඩයකට උපරිම ලේඛන {max}ක් තිබිය හැක. |
| `files.addPdf` | Add another PDF | තවත් PDF එකක් එක් කරන්න |
| `files.choosePdfs` | Choose PDFs | PDF තෝරන්න |
| `files.kb` | {size} KB | KB {size} |
| `files.mb` | {size} MB | MB {size} |

## voice

| Key | English | Sinhala |
| --- | --- | --- |
| `voice.cantRecord` | This browser can't record sound. Upload a recording instead. | මෙම බ්‍රවුසරයට ශබ්ද පටිගත කළ නොහැක. ඒ වෙනුවට පටිගත කිරීමක් උඩුගත කරන්න. |
| `voice.noMic` | We couldn't use your microphone. Allow it in your browser, or upload a recording instead. | ඔබේ මයික්‍රෆෝනය භාවිතා කළ නොහැකි විය. ඔබේ බ්‍රවුසරයේ එයට ඉඩ දෙන්න, නැතහොත් පටිගත කිරීමක් උඩුගත කරන්න. |
| `voice.tooBig` | Choose a recording of {mb} MB or less. | MB {mb} හෝ ඊට අඩු පටිගත කිරීමක් තෝරන්න. |
| `voice.recording` | Recording… {time} / {max} | පටිගත කරමින්… {time} / {max} |
| `voice.stop` | Stop | නවත්වන්න |
| `voice.remove` | Remove | ඉවත් කරන්න |
| `voice.record` | Record a voice note | හඬ සටහනක් පටිගත කරන්න |
| `voice.upload` | Upload a recording | පටිගත කිරීමක් උඩුගත කරන්න |
| `voice.limit.one` | Up to {count} minute. | විනාඩි {count} දක්වා. |
| `voice.limit.other` | Up to {count} minutes. | විනාඩි {count} දක්වා. |

## profile

| Key | English | Sinhala |
| --- | --- | --- |
| `profile.notLoggedIn` | You're not logged in | ඔබ ඇතුළු වී නැත |
| `profile.notLoggedInText` | Log in to see your profile, or create a free account. | ඔබේ පැතිකඩ බැලීමට ඇතුළු වන්න, නැතහොත් නොමිලේ ගිණුමක් සාදන්න. |
| `profile.loading` | Loading your profile… | ඔබේ පැතිකඩ පූරණය වෙමින්… |
| `profile.roles.admin` | FixIT team | FixIT කණ්ඩායම |
| `profile.roles.customer` | Customer | පාරිභෝගිකයා |
| `profile.roles.provider` | Professional | වෘත්තිකයා |
| `profile.admin.verification` | Worker verification | සේවක තහවුරු කිරීම |
| `profile.admin.verificationText` | Check new professionals' documents and decide who gets verified. | නව වෘත්තිකයින්ගේ ලේඛන පරීක්ෂා කර තහවුරු කළ යුත්තේ කාවදැයි තීරණය කරන්න. |
| `profile.admin.openQueue` | Open the queue | පෝලිම විවෘත කරන්න |
| `profile.admin.disputes` | Disputes | පැමිණිලි |
| `profile.admin.disputesText` | Read both sides of a dispute on a job and decide what happens. | වැඩයක පැමිණිල්ලක දෙපැත්තම කියවා සිදු විය යුතු දේ තීරණය කරන්න. |
| `profile.admin.seeDisputes` | See disputes | පැමිණිලි බලන්න |
| `profile.admin.dashboard` | Dashboard | උපකරණ පුවරුව |
| `profile.admin.dashboardText` | Users, jobs, reviews, coordination, reports and settings, all from here. | පරිශීලකයින්, වැඩ, සමාලෝචන, සම්බන්ධීකරණය, වාර්තා සහ සැකසුම් සියල්ල මෙතැනින්. |
| `profile.admin.openDashboard` | Open the dashboard | උපකරණ පුවරුව විවෘත කරන්න |
| `profile.photoFailed` | We couldn't save your photo. Please try again. | ඔබේ ඡායාරූපය සුරැකිය නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `profile.changePhoto` | Change photo | ඡායාරූපය වෙනස් කරන්න |
| `profile.addPhoto` | Add a photo | ඡායාරූපයක් එක් කරන්න |
| `profile.removePhoto` | Remove photo | ඡායාරූපය ඉවත් කරන්න |
| `profile.photoTypes` | JPG, PNG or WebP, up to 10 MB. | JPG, PNG හෝ WebP, MB 10 දක්වා. |
| `profile.customer.details` | Your details | ඔබේ විස්තර |
| `profile.customer.editDetails` | Edit details | විස්තර සංස්කරණය කරන්න |
| `profile.customer.name` | Name | නම |
| `profile.customer.fullName` | {title} {first} {last} | {title} {first} {last} |
| `profile.customer.mobile` | Mobile number | ජංගම දුරකථන අංකය |
| `profile.customer.location` | Location | ස්ථානය |
| `profile.customer.place` | {district}, {province} | {district}, {province} |
| `profile.customer.landmark` | Landmark | සලකුණ |
| `profile.customer.business` | Business | ව්‍යාපාරය |
| `profile.customer.otherContact` | Other contact | වෙනත් සම්බන්ධතාව |
| `profile.customer.memberSince` | Member since | සාමාජිකත්වය ලැබූ දිනය |
| `profile.edit.loggedOut` | Please log in to edit your details. | ඔබේ විස්තර සංස්කරණය කිරීමට කරුණාකර ඇතුළු වන්න. |
| `profile.edit.title` | Edit your details | ඔබේ විස්තර සංස්කරණය කරන්න |
| `profile.edit.intro` | Professionals see these when you post a job. | ඔබ වැඩක් පළ කරන විට වෘත්තිකයින්ට මේවා පෙනේ. |
| `profile.edit.personTitle` | Title | ගෞරව නාමය |
| `profile.edit.firstName` | First name | මුල් නම |
| `profile.edit.lastName` | Last name | වාසගම |
| `profile.edit.mobile` | Mobile number | ජංගම දුරකථන අංකය |
| `profile.edit.business` | Business name | ව්‍යාපාරයේ නම |
| `profile.edit.businessHint` | If you hire for a shop, office or other business. | ඔබ සාප්පුවක්, කාර්‍යාලයක් හෝ වෙනත් ව්‍යාපාරයක් සඳහා සේවා ලබා ගන්නේ නම්. |
| `profile.edit.province` | Province | පළාත |
| `profile.edit.district` | District | දිස්ත්‍රික්කය |
| `profile.edit.provinceFirst` | Choose a province first | මුලින් පළාතක් තෝරන්න |
| `profile.edit.landmark` | Nearest landmark | ළඟම සලකුණ |
| `profile.edit.addOther` | Add someone else we can call about your jobs | ඔබේ වැඩ ගැන අපට ඇමතිය හැකි වෙනත් අයෙකු එක් කරන්න |
| `profile.edit.otherName` | Their name | ඔවුන්ගේ නම |
| `profile.edit.otherPhone` | Their phone number | ඔවුන්ගේ දුරකථන අංකය |
| `profile.edit.saveFailed` | We couldn't save your details. Please try again. | ඔබේ විස්තර සුරැකිය නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `profile.edit.save` | Save details | විස්තර සුරකින්න |
| `profile.edit.errors.title` | Enter your title. | ඔබේ ගෞරව නාමය ඇතුළත් කරන්න. |
| `profile.edit.errors.firstName` | Enter your first name. | ඔබේ මුල් නම ඇතුළත් කරන්න. |
| `profile.edit.errors.lastName` | Enter your last name. | ඔබේ වාසගම ඇතුළත් කරන්න. |
| `profile.edit.errors.mobile` | Enter a Sri Lankan mobile number, like 077 123 4567. | ශ්‍රී ලංකාවේ ජංගම දුරකථන අංකයක් ඇතුළත් කරන්න, උදා. 077 123 4567. |
| `profile.edit.errors.province` | Choose your province. | ඔබේ පළාත තෝරන්න. |
| `profile.edit.errors.district` | Choose your district. | ඔබේ දිස්ත්‍රික්කය තෝරන්න. |
| `profile.edit.errors.otherName` | Enter their name. | ඔවුන්ගේ නම ඇතුළත් කරන්න. |
| `profile.edit.errors.otherPhone` | Enter a Sri Lankan phone number. | ශ්‍රී ලංකාවේ දුරකථන අංකයක් ඇතුළත් කරන්න. |
| `profile.worker.portfolio` | Portfolio | කෘති සංග්‍රහය |
| `profile.worker.managePortfolio` | Manage portfolio | කෘති සංග්‍රහය කළමනාකරණය |
| `profile.worker.portfolioEmpty` | Show customers photos of jobs you've done. Profiles with photos get more replies. | ඔබ කළ වැඩවල ඡායාරූප පාරිභෝගිකයින්ට පෙන්වන්න. ඡායාරූප සහිත පැතිකඩවලට වැඩි ප්‍රතිචාර ලැබේ. |
| `profile.worker.portfolioCount.one` | {count} job in your portfolio. | ඔබේ කෘති සංග්‍රහයේ වැඩ {count}ක්. |
| `profile.worker.portfolioCount.other` | {count} jobs in your portfolio. | ඔබේ කෘති සංග්‍රහයේ වැඩ {count}ක්. |
| `profile.worker.verified` | You're verified | ඔබ තහවුරු කර ඇත |
| `profile.worker.verifiedText` | Customers can find your profile and hire you with confidence. | පාරිභෝගිකයින්ට ඔබේ පැතිකඩ සොයාගෙන විශ්වාසයෙන් ඔබව කුලියට ගත හැක. |
| `profile.worker.viewPublic` | View public profile | පොදු පැතිකඩ බලන්න |
| `profile.worker.checking` | We're checking your documents | අපි ඔබේ ලේඛන පරීක්ෂා කරමින් සිටිමු |
| `profile.worker.checkingText` | This usually takes 1–2 working days. We'll let you know when you can start sending quotations. | මෙයට සාමාන්‍යයෙන් වැඩ කරන දින 1–2ක් ගත වේ. ඔබට මිල ගණන් යැවීම ආරම්භ කළ හැකි විට අපි ඔබට දන්වන්නෙමු. |
| `profile.worker.rejected` | We couldn't verify your account | ඔබේ ගිණුම තහවුරු කළ නොහැකි විය |
| `profile.worker.needsMore` | We need a little more from you | අපට ඔබෙන් තව ටිකක් අවශ්‍යයි |
| `profile.worker.sendDocs` | Send your documents to get verified | තහවුරු වීමට ඔබේ ලේඛන එවන්න |
| `profile.worker.teamMessage` | Message from the FixIT team | FixIT කණ්ඩායමේ පණිවිඩය |
| `profile.worker.uploadFailed` | We couldn't upload your files. Please try again. | ඔබේ ගොනු උඩුගත කළ නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `profile.worker.sending` | What are you sending? | ඔබ එවන්නේ කුමක්ද? |
| `profile.worker.chooseFiles` | Choose files | ගොනු තෝරන්න |
| `profile.worker.docTypes` | PDF or JPG, up to 10 MB each. Your documents are kept private. | PDF හෝ JPG, එකක් MB 10 දක්වා. ඔබේ ලේඛන පෞද්ගලිකව තබා ගැනේ. |
| `profile.worker.uploaded` | Uploaded. We'll check it soon. | උඩුගත කළා. අපි ඉක්මනින් පරීක්ෂා කරන්නෙමු. |
| `profile.worker.fewMinutes` | A few minutes | විනාඩි කිහිපයක් |
| `profile.worker.complete` | Complete your profile | ඔබේ පැතිකඩ සම්පූර්ණ කරන්න |
| `profile.worker.completeText` | Tell customers what you do, where you work and when you're available. Complete profiles are shown to customers once you're verified. | ඔබ කරන දේ, වැඩ කරන ස්ථාන සහ ඔබට කාලය ඇති වේලාවන් පාරිභෝගිකයින්ට කියන්න. ඔබ තහවුරු වූ පසු සම්පූර්ණ පැතිකඩ පාරිභෝගිකයින්ට පෙන්වනු ලැබේ. |
| `profile.worker.completeButton` | Complete my profile | මගේ පැතිකඩ සම්පූර්ණ කරන්න |
| `profile.worker.workProfile` | Your work profile | ඔබේ වැඩ පැතිකඩ |
| `profile.worker.edit` | Edit | සංස්කරණය |
| `profile.worker.mainWork` | Main work | ප්‍රධාන වැඩ |
| `profile.worker.alsoDoes` | Also does | තවත් කරන වැඩ |
| `profile.worker.otherWork` | Other work | වෙනත් වැඩ |
| `profile.worker.experience` | Experience | පළපුරුද්ද |
| `profile.worker.basedIn` | Based in | පදිංචි ස්ථානය |
| `profile.worker.takesJobsIn` | Takes jobs in | වැඩ භාර ගන්නා ප්‍රදේශ |
| `profile.worker.willTravel` | {districts} · will travel further | {districts} · ඊට එහාටත් යයි |
| `profile.worker.works` | Works | වැඩ කරන ආකාරය |
| `profile.worker.workingDays` | Working days | වැඩ කරන දින |
| `profile.worker.dayHours` | {day} {start}–{end} | {day} {start}–{end} |
| `profile.worker.timeOff` | Time off | නිවාඩු |
| `profile.worker.dateRange` | {start} – {end} | {start} – {end} |
| `profile.worker.documents` | Your documents | ඔබේ ලේඛන |
| `profile.worker.noDocuments` | No documents yet. | තවම ලේඛන නැත. |
| `profile.worker.document` | Document | ලේඛනය |
| `profile.worker.documentsPrivate` | Only you and the FixIT team can see these. Customers never do. | මේවා දැකිය හැක්කේ ඔබට සහ FixIT කණ්ඩායමට පමණි. පාරිභෝගිකයින්ට කිසිදා නොපෙනේ. |

## portfolio

| Key | English | Sinhala |
| --- | --- | --- |
| `portfolio.errors.title` | Give the job a title. | වැඩයට මාතෘකාවක් දෙන්න. |
| `portfolio.errors.future` | The date can't be in the future. | දිනය අනාගතයේ විය නොහැක. |
| `portfolio.errors.room.one` | You can add {count} more photo to this job. | ඔබට මෙම වැඩයට තවත් ඡායාරූප {count}ක් එක් කළ හැක. |
| `portfolio.errors.room.other` | You can add {count} more photos to this job. | ඔබට මෙම වැඩයට තවත් ඡායාරූප {count}ක් එක් කළ හැක. |
| `portfolio.errors.tooBig` | Each photo must be under {mb} MB. | සෑම ඡායාරූපයක්ම MB {mb}ට අඩු විය යුතුයි. |
| `portfolio.errors.noPhotos` | Add at least one photo. | අවම වශයෙන් එක් ඡායාරූපයක් එක් කරන්න. |
| `portfolio.onlyProfessionals` | Only professionals have a portfolio. | කෘති සංග්‍රහයක් ඇත්තේ වෘත්තිකයින්ට පමණි. |
| `portfolio.myProfile` | My profile | මගේ පැතිකඩ |
| `portfolio.title` | Your portfolio | ඔබේ කෘති සංග්‍රහය |
| `portfolio.intro` | Photos of jobs you've done. Customers see them on your profile. | ඔබ කළ වැඩවල ඡායාරූප. පාරිභෝගිකයින් ඒවා ඔබේ පැතිකඩෙහි දකිනවා. |
| `portfolio.addJob` | Add a job | වැඩක් එක් කරන්න |
| `portfolio.emptyTitle` | No jobs yet | තවම වැඩ නැත |
| `portfolio.emptyText` | Add a few of your best jobs with before and after photos. | ඔබේ හොඳම වැඩ කිහිපයක්, පෙර සහ පසු ඡායාරූප සමඟ එක් කරන්න. |
| `portfolio.jobTitle` | Job title | වැඩයේ මාතෘකාව |
| `portfolio.jobTitlePlaceholder` | Like kitchen rewiring in Kandy | උදා. මහනුවර කුස්සියක නැවත විදුලි රැහැන් ඇදීම |
| `portfolio.typeOfWork` | Type of work | වැඩ වර්ගය |
| `portfolio.finishedOn` | Finished on | නිම කළ දිනය |
| `portfolio.whatDidYouDo` | What did you do? | ඔබ කළේ කුමක්ද? |
| `portfolio.saveFailed` | We couldn't save this job. Please try again. | මෙම වැඩය සුරැකිය නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `portfolio.photos` | Photos | ඡායාරූප |
| `portfolio.photosHint` | 1 to {max} photos. JPG, PNG or WebP, up to {mb} MB each. | ඡායාරූප 1 සිට {max} දක්වා. JPG, PNG හෝ WebP, එකක් MB {mb} දක්වා. |
| `portfolio.choosePhotos` | Choose photos | ඡායාරූප තෝරන්න |
| `portfolio.addToPortfolio` | Add to portfolio | කෘති සංග්‍රහයට එක් කරන්න |
| `portfolio.changesFailed` | We couldn't save your changes. | ඔබේ වෙනස්කම් සුරැකිය නොහැකි විය. |
| `portfolio.addPhotosFailed` | We couldn't add the photos. | ඡායාරූප එක් කළ නොහැකි විය. |
| `portfolio.save` | Save | සුරකින්න |
| `portfolio.edit` | Edit | සංස්කරණය |
| `portfolio.removeFailed` | We couldn't remove this job. | මෙම වැඩය ඉවත් කළ නොහැකි විය. |
| `portfolio.removeForGood` | Remove for good | සදහටම ඉවත් කරන්න |
| `portfolio.photoAlt` | {title}, photo {number} | {title}, ඡායාරූපය {number} |
| `portfolio.removePhoto` | Remove photo {number} | ඡායාරූපය {number} ඉවත් කරන්න |
| `portfolio.removePhotoFailed` | We couldn't remove the photo. | ඡායාරූපය ඉවත් කළ නොහැකි විය. |
| `portfolio.addPhotos` | Add photos | ඡායාරූප එක් කරන්න |

## setup

| Key | English | Sinhala |
| --- | --- | --- |
| `setup.steps[0].label` | Your work | ඔබේ වැඩ |
| `setup.steps[0].title` | What do you do best? | ඔබ හොඳින්ම කරන්නේ කුමක්ද? |
| `setup.steps[0].description` | Choose your main type of work, and anything else you do. | ඔබේ ප්‍රධාන වැඩ වර්ගය සහ ඔබ කරන වෙනත් දේ තෝරන්න. |
| `setup.steps[1].label` | Where you work | වැඩ කරන ස්ථාන |
| `setup.steps[1].title` | Where do you work? | ඔබ වැඩ කරන්නේ කොහේද? |
| `setup.steps[1].description` | We'll show you jobs in the districts you choose. | ඔබ තෝරන දිස්ත්‍රික්කවල වැඩ අපි ඔබට පෙන්වන්නෙමු. |
| `setup.steps[2].label` | When you work | වැඩ කරන කාලය |
| `setup.steps[2].title` | When can customers book you? | පාරිභෝගිකයින්ට ඔබව වෙන් කර ගත හැක්කේ කවදාද? |
| `setup.steps[2].description` | Your usual days and hours, and any time off coming up. | ඔබේ සුපුරුදු දින සහ වේලාවන්, සහ ඉදිරියේ ඇති නිවාඩු. |
| `setup.steps[3].label` | About you | ඔබ ගැන |
| `setup.steps[3].title` | Introduce yourself | ඔබව හඳුන්වා දෙන්න |
| `setup.steps[3].description` | This is the first thing customers read on your profile. | පාරිභෝගිකයින් ඔබේ පැතිකඩෙහි මුලින්ම කියවන්නේ මෙයයි. |
| `setup.errors.primary` | Choose your main type of work. | ඔබේ ප්‍රධාන වැඩ වර්ගය තෝරන්න. |
| `setup.errors.experience` | Choose how long you've done this work. | ඔබ මෙම වැඩය කරන කාලය තෝරන්න. |
| `setup.errors.baseDistrict` | Choose the district you're based in. | ඔබ පදිංචි දිස්ත්‍රික්කය තෝරන්න. |
| `setup.errors.baseCity` | Enter your city or town. | ඔබේ නගරය ඇතුළත් කරන්න. |
| `setup.errors.coverage` | Choose at least one district. | අවම වශයෙන් එක් දිස්ත්‍රික්කයක් තෝරන්න. |
| `setup.errors.workType` | Choose full-time or part-time. | පූර්ණ කාලීන හෝ අර්ධ කාලීන තෝරන්න. |
| `setup.errors.noDays` | Choose at least one working day. | අවම වශයෙන් එක් වැඩ කරන දිනයක් තෝරන්න. |
| `setup.errors.dayHours` | On {day}, the end time must be after the start time. | {day} දින, අවසන් වේලාව ආරම්භක වේලාවට පසු විය යුතුයි. |
| `setup.errors.bothDays` | Choose both days, or remove this period. | දින දෙකම තෝරන්න, නැතහොත් මෙම කාලය ඉවත් කරන්න. |
| `setup.errors.order` | The last day must be on or after the first day. | අවසන් දිනය පළමු දිනය හෝ ඊට පසු විය යුතුයි. |
| `setup.errors.past` | This period is in the past. Remove it. | මෙම කාලය අතීතයේ ය. එය ඉවත් කරන්න. |
| `setup.errors.min` | Write at least {min} characters. | අවම වශයෙන් අකුරු {min}ක් ලියන්න. |
| `setup.errors.max` | Keep it under {max} characters. | අකුරු {max}කට අඩුවෙන් තබන්න. |
| `setup.onlyProfessionals` | Only professionals can set up a work profile. Please log in with your professional account. | වැඩ පැතිකඩක් සැකසිය හැක්කේ වෘත්තිකයින්ට පමණි. කරුණාකර ඔබේ වෘත්තීය ගිණුමෙන් ඇතුළු වන්න. |
| `setup.saveFailed` | We couldn't save your profile. Please try again. | ඔබේ පැතිකඩ සුරැකිය නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `setup.asideEyebrow` | Your work profile | ඔබේ වැඩ පැතිකඩ |
| `setup.asideTitle` | Help customers choose you. | පාරිභෝගිකයින්ට ඔබව තෝරා ගැනීමට උදව් කරන්න. |
| `setup.asidePoints[0]` | Show the work you do best | ඔබ හොඳින්ම කරන වැඩ පෙන්වන්න |
| `setup.asidePoints[1]` | Get jobs in the districts you choose | ඔබ තෝරන දිස්ත්‍රික්කවලින් වැඩ ලබා ගන්න |
| `setup.asidePoints[2]` | Set the days and hours that suit you | ඔබට ගැළපෙන දින සහ වේලාවන් සකසන්න |
| `setup.later` | Later | පසුව |
| `setup.saveProfile` | Save my profile | මගේ පැතිකඩ සුරකින්න |
| `setup.savedOnLast` | Changes are saved on the last step. {link} | වෙනස්කම් සුරැකෙන්නේ අවසන් පියවරේදීය. {link} |
| `setup.backToProfile` | Back to my profile | මගේ පැතිකඩ වෙත ආපසු |
| `setup.mainWork` | Your main type of work | ඔබේ ප්‍රධාන වැඩ වර්ගය |
| `setup.mainWorkHint` | Customers looking for this will see you first. | මෙය සොයන පාරිභෝගිකයින්ට ඔබව මුලින්ම පෙනේ. |
| `setup.otherWork` | Other work you do | ඔබ කරන වෙනත් වැඩ |
| `setup.otherWorkHint` | Tap everything else you can take on. | ඔබට භාර ගත හැකි අනෙක් සියල්ල තෝරන්න. |
| `setup.anythingElse` | Anything else? | වෙනත් යමක්? |
| `setup.anythingElsePlaceholder` | Like solar panels or pool cleaning | උදා. සූර්‍ය පැනල හෝ තටාක පිරිසිදු කිරීම |
| `setup.experience` | Years of experience | පළපුරුද්ද (වසර) |
| `setup.baseDistrict` | District you're based in | ඔබ පදිංචි දිස්ත්‍රික්කය |
| `setup.city` | City or town | නගරය |
| `setup.cityPlaceholder` | Like Peradeniya | උදා. පේරාදෙණිය |
| `setup.coverage` | Which districts do you take jobs in? | ඔබ වැඩ භාර ගන්නේ කුමන දිස්ත්‍රික්කවලද? |
| `setup.coverageHint` | Tap every district you can travel to. | ඔබට යා හැකි සෑම දිස්ත්‍රික්කයක්ම තෝරන්න. |
| `setup.allChosen` | All {total} districts chosen | දිස්ත්‍රික්ක {total}ම තෝරා ඇත |
| `setup.someChosen` | {count} of {total} chosen | {total}න් {count}ක් තෝරා ඇත |
| `setup.clearAll` | Clear all | සියල්ල ඉවත් කරන්න |
| `setup.chooseAllSriLanka` | Choose all of Sri Lanka | මුළු ශ්‍රී ලංකාවම තෝරන්න |
| `setup.clear` | Clear | ඉවත් කරන්න |
| `setup.chooseAll` | Choose all | සියල්ල තෝරන්න |
| `setup.clearIn` | Clear {province} | {province} ඉවත් කරන්න |
| `setup.chooseAllIn` | Choose all in {province} | {province} සියල්ල තෝරන්න |
| `setup.travel` | I can travel further for bigger jobs | විශාල වැඩ සඳහා මට තවත් දුර යා හැක |
| `setup.workType` | How do you work? | ඔබ වැඩ කරන්නේ කෙසේද? |
| `setup.hours` | Working days and hours | වැඩ කරන දින සහ වේලාවන් |
| `setup.hoursHint` | Tick the days you usually work. | ඔබ සාමාන්‍යයෙන් වැඩ කරන දින සලකුණු කරන්න. |
| `setup.startTime` | {day} start time | {day} ආරම්භක වේලාව |
| `setup.endTime` | {day} end time | {day} අවසන් වේලාව |
| `setup.to` | to | දක්වා |
| `setup.notWorking` | Not working | වැඩ නැත |
| `setup.timeOff` | Time off | නිවාඩු |
| `setup.timeOffHint` | Holidays or leave coming up. Customers will see you're away. | ඉදිරියේ ඇති නිවාඩු. ඔබ නොමැති බව පාරිභෝගිකයින්ට පෙනේ. |
| `setup.firstDay` | First day | පළමු දිනය |
| `setup.lastDay` | Last day | අවසන් දිනය |
| `setup.removePeriod` | Remove this period | මෙම කාලය ඉවත් කරන්න |
| `setup.reason` | Reason | හේතුව |
| `setup.reasonPlaceholder` | Like a family event | උදා. පවුලේ උත්සවයක් |
| `setup.addTimeOff` | Add time off | නිවාඩු එක් කරන්න |
| `setup.about` | About your work | ඔබේ වැඩ ගැන |
| `setup.aboutHint` | What you do, how long you've done it and what customers like about your work. At least {min} characters. | ඔබ කරන දේ, එය කොපමණ කලක් කර ඇත්ද සහ පාරිභෝගිකයින් ඔබේ වැඩෙහි කැමති දේ. අවම වශයෙන් අකුරු {min}ක්. |
| `setup.aboutPlaceholder` | I'm an electrician with 10 years of experience in house wiring, repairs and solar panel installation… | මම නිවාස විදුලි රැහැන්, අලුත්වැඩියා සහ සූර්‍ය පැනල සවි කිරීම පිළිබඳ වසර 10ක පළපුරුද්දක් ඇති විදුලි කාර්මිකයෙක්… |

## quotes

| Key | English | Sinhala |
| --- | --- | --- |
| `quotes.units.hours.one` | {count} hour | පැය {count} |
| `quotes.units.hours.other` | {count} hours | පැය {count} |
| `quotes.units.days.one` | {count} day | දින {count} |
| `quotes.units.days.other` | {count} days | දින {count} |
| `quotes.units.weeks.one` | {count} week | සති {count} |
| `quotes.units.weeks.other` | {count} weeks | සති {count} |
| `quotes.unitNames.hours` | Hours | පැය |
| `quotes.unitNames.days` | Days | දින |
| `quotes.unitNames.weeks` | Weeks | සති |
| `quotes.status.worker.pending` | Waiting for the customer | පාරිභෝගිකයා බලාපොරොත්තුවෙන් |
| `quotes.status.worker.selected` | You were selected | ඔබව තෝරා ගත්තා |
| `quotes.status.worker.accepted` | The job is yours | වැඩය ඔබටයි |
| `quotes.status.worker.declined` | Not chosen | තෝරා නොගත්තා |
| `quotes.status.worker.worker_declined` | You turned it down | ඔබ එය ප්‍රතික්ෂේප කළා |
| `quotes.status.worker.withdrawn` | Withdrawn | ඉල්ලා අස් කර ගත්තා |
| `quotes.status.worker.closed` | Job closed | වැඩය වසා ඇත |
| `quotes.status.customer.pending` | New | නව |
| `quotes.status.customer.selected` | Selected | තෝරා ගත්තා |
| `quotes.status.customer.accepted` | Booked | වෙන් කළා |
| `quotes.status.customer.declined` | Declined | ප්‍රතික්ෂේප කළා |
| `quotes.status.customer.worker_declined` | Turned down | ප්‍රතික්ෂේප විය |
| `quotes.status.customer.withdrawn` | Withdrawn | ඉල්ලා අස් කර ගත්තා |
| `quotes.status.customer.closed` | Closed | වසා ඇත |
| `quotes.terms.price` | Price | මිල |
| `quotes.terms.time` | Time to finish | නිම කිරීමට කාලය |
| `quotes.terms.canStart` | Can start | ආරම්භ කළ හැකි දිනය |
| `quotes.terms.included` | Included | ඇතුළත් |
| `quotes.terms.notIncluded` | Not included | ඇතුළත් නොවේ |
| `quotes.terms.needs` | Needs from the customer | පාරිභෝගිකයාගෙන් අවශ්‍ය දේ |
| `quotes.photo` | Photo | ඡායාරූපය |
| `quotes.document` | Document | ලේඛනය |
| `quotes.row.canStart` | Can start {date} | {date} ආරම්භ කළ හැක |
| `quotes.row.files.one` | {count} file | ගොනු {count} |
| `quotes.row.files.other` | {count} files | ගොනු {count} |
| `quotes.row.sent` | Sent {date} | {date} යැව්වා |
| `quotes.row.sentUpdated` | Sent {date}, updated {updated} | {date} යැව්වා, {updated} යාවත්කාලීන කළා |
| `quotes.my.noneTitle` | No quotations waiting | බලාපොරොත්තුවෙන් සිටින මිල ගණන් නැත |
| `quotes.my.noneText` | Find a job in your line of work and send your price and plan. | ඔබේ ක්ෂේත්‍රයේ වැඩක් සොයා ඔබේ මිල සහ සැලැස්ම යවන්න. |
| `quotes.my.pastEmpty` | Quotations that were declined, withdrawn or closed will show here. | ප්‍රතික්ෂේප කළ, ඉල්ලා අස් කර ගත් හෝ වසා දැමූ මිල ගණන් මෙහි පෙන්වනු ඇත. |
| `quotes.my.title` | My quotations | මගේ මිල ගණන් |
| `quotes.my.intro` | The quotations you've sent, and where each one stands. | ඔබ යැවූ මිල ගණන් සහ එක් එක් එකෙහි තත්ත්වය. |
| `quotes.my.tabs` | Which quotations | කුමන මිල ගණන්ද |
| `quotes.my.active` | Active | සක්‍රිය |
| `quotes.my.past` | Past | පැරණි |
| `quotes.my.loggedOutTitle` | Log in to see your quotations | ඔබේ මිල ගණන් බැලීමට ඇතුළු වන්න |
| `quotes.my.loggedOutText` | The quotations you've sent are here once you log in. | ඔබ ඇතුළු වූ පසු ඔබ යැවූ මිල ගණන් මෙහි ඇත. |
| `quotes.my.customersText` | Customers find the quotations for their jobs on each job's page. | පාරිභෝගිකයින් තම වැඩවලට ලැබුණු මිල ගණන් එක් එක් වැඩයේ පිටුවෙහි දකිනවා. |
| `quotes.panel.yours` | Your quotation | ඔබේ මිල ගණන |
| `quotes.panel.loadFailed` | We couldn't load your quotation just now. | මේ මොහොතේ ඔබේ මිල ගණන පූරණය කළ නොහැකි විය. |
| `quotes.panel.interested` | Interested? | කැමතිද? |
| `quotes.panel.canQuote` | Send your price and plan. Only the customer sees it; other professionals never do. | ඔබේ මිල සහ සැලැස්ම යවන්න. එය දකින්නේ පාරිභෝගිකයා පමණි; වෙනත් වෘත්තිකයින්ට කිසිදා නොපෙනේ. |
| `quotes.panel.send` | Send a quotation | මිල ගණනක් යවන්න |
| `quotes.panel.goToProfile` | Go to my profile | මගේ පැතිකඩ වෙත යන්න |
| `quotes.panel.notes.selected` | The customer chose you. Next, you both confirm the job; you'll get the customer's address and phone number then. | පාරිභෝගිකයා ඔබව තෝරා ගත්තා. ඊළඟට, ඔබ දෙදෙනාම වැඩය තහවුරු කරන්න; එවිට ඔබට පාරිභෝගිකයාගේ ලිපිනය සහ දුරකථන අංකය ලැබේ. |
| `quotes.panel.notes.accepted` | You've both confirmed: the job is yours. The address and the customer's phone number are with the booking. | ඔබ දෙදෙනාම තහවුරු කළා: වැඩය ඔබටයි. ලිපිනය සහ පාරිභෝගිකයාගේ දුරකථන අංකය වෙන් කිරීම සමඟ ඇත. |
| `quotes.panel.notes.declined` | The customer decided not to go ahead with your quotation. | පාරිභෝගිකයා ඔබේ මිල ගණන සමඟ ඉදිරියට නොයාමට තීරණය කළා. |
| `quotes.panel.notes.worker_declined` | You turned this job down. | ඔබ මෙම වැඩය ප්‍රතික්ෂේප කළා. |
| `quotes.panel.notes.withdrawn` | You withdrew this quotation. | ඔබ මෙම මිල ගණන ඉල්ලා අස් කර ගත්තා. |
| `quotes.panel.notes.closed` | This job is closed: it was cancelled, or went to someone else. | මෙම වැඩය වසා ඇත: එය අවලංගු කළා, නැතහොත් වෙනත් අයෙකුට ලැබුණා. |
| `quotes.panel.notes.waiting` | Waiting for the customer to choose. You can change or withdraw it until then. | පාරිභෝගිකයා තෝරන තුරු බලාපොරොත්තුවෙන්. එතෙක් ඔබට එය වෙනස් කිරීමට හෝ ඉල්ලා අස් කර ගැනීමට හැක. |
| `quotes.panel.notes.onHold` | The customer has selected a professional, so quotations are on hold. | පාරිභෝගිකයා වෘත්තිකයෙකු තෝරා ඇති නිසා මිල ගණන් අත්හිටුවා ඇත. |
| `quotes.panel.withdrawFailed` | We couldn't withdraw it. Please try again. | එය ඉල්ලා අස් කර ගත නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `quotes.panel.summary` | {duration} · can start {date} | {duration} · {date} ආරම්භ කළ හැක |
| `quotes.panel.planAndFiles` | Your plan and files | ඔබේ සැලැස්ම සහ ගොනු |
| `quotes.panel.reviewConfirm` | Review and confirm | බලා තහවුරු කරන්න |
| `quotes.panel.progress` | Job progress | වැඩයේ ප්‍රගතිය |
| `quotes.panel.booking` | Booking and contacts | වෙන් කිරීම සහ සම්බන්ධතා |
| `quotes.panel.messageCustomer` | Message the customer | පාරිභෝගිකයාට පණිවිඩයක් |
| `quotes.panel.review` | Rating and review | ශ්‍රේණිගත කිරීම සහ සමාලෝචනය |
| `quotes.panel.change` | Change quotation | මිල ගණන වෙනස් කරන්න |
| `quotes.panel.withdraw` | Withdraw | ඉල්ලා අස් කර ගන්න |
| `quotes.panel.withdrawTitle` | Withdraw your quotation? | ඔබේ මිල ගණන ඉල්ලා අස් කර ගන්නවාද? |
| `quotes.panel.withdrawText` | The customer won't see it any more, and you can't send another for this job. | පාරිභෝගිකයාට එය තවදුරටත් නොපෙනේ, තවද ඔබට මෙම වැඩයට තවත් එකක් යැවිය නොහැක. |
| `quotes.panel.withdrawing` | Withdrawing… | ඉල්ලා අස් කර ගනිමින්… |
| `quotes.panel.confirmWithdraw` | Yes, withdraw it | ඔව්, ඉල්ලා අස් කර ගන්න |
| `quotes.panel.keep` | Keep it | තබා ගන්න |
| `quotes.panel.completed` | Completed | නිම කළා |
| `quotes.panel.booked` | Booked | වෙන් කළා |
| `quotes.panel.completedText` | This job is complete. Rate your professional's work to help other customers choose. | මෙම වැඩය නිම කර ඇත. අනෙක් පාරිභෝගිකයින්ට තෝරා ගැනීමට උදව් වන ලෙස ඔබේ වෘත්තිකයාගේ වැඩය ශ්‍රේණිගත කරන්න. |
| `quotes.panel.bookedText` | You and your professional have both confirmed. Follow the visit and their updates, and check the work when they finish. Their phone number is with the booking. | ඔබ සහ ඔබේ වෘත්තිකයා දෙදෙනාම තහවුරු කළා. පැමිණීම සහ ඔවුන්ගේ යාවත්කාලීන අනුගමනය කර, ඔවුන් නිම කළ විට වැඩය පරීක්ෂා කරන්න. ඔවුන්ගේ දුරකථන අංකය වෙන් කිරීම සමඟ ඇත. |
| `quotes.panel.messages` | Messages | පණිවිඩ |
| `quotes.panel.seeQuotations` | See quotations | මිල ගණන් බලන්න |
| `quotes.panel.awaitingText` | You've selected a professional. Confirm the booking with the job's address; until you both confirm, you can still change your mind. | ඔබ වෘත්තිකයෙකු තෝරා ඇත. වැඩයේ ලිපිනය සමඟ වෙන් කිරීම තහවුරු කරන්න; ඔබ දෙදෙනාම තහවුරු කරන තුරු ඔබට තවමත් අදහස වෙනස් කළ හැක. |
| `quotes.panel.countText.one` | {count} quotation so far. Compare them and choose; nothing is picked for you. | මෙතෙක් මිල ගණන් {count}ක්. ඒවා සසඳා තෝරන්න; ඔබ වෙනුවෙන් කිසිවක් තෝරන්නේ නැත. |
| `quotes.panel.countText.other` | {count} quotations so far. Compare them and choose; nothing is picked for you. | මෙතෙක් මිල ගණන් {count}ක්. ඒවා සසඳා තෝරන්න; ඔබ වෙනුවෙන් කිසිවක් තෝරන්නේ නැත. |
| `quotes.panel.noneText` | No quotations yet. Professionals' quotations will show here; you compare them and choose. | තවම මිල ගණන් නැත. වෘත්තිකයින්ගේ මිල ගණන් මෙහි පෙන්වනු ඇත; ඔබ ඒවා සසඳා තෝරන්න. |
| `quotes.panel.quotations` | Quotations | මිල ගණන් |
| `quotes.panel.confirmBooking` | Confirm the booking | වෙන් කිරීම තහවුරු කරන්න |
| `quotes.panel.compare` | Compare quotations | මිල ගණන් සසඳන්න |

## quoteForm

| Key | English | Sinhala |
| --- | --- | --- |
| `quoteForm.errors.price` | Enter your price. | ඔබේ මිල ඇතුළත් කරන්න. |
| `quoteForm.errors.wholeRupees` | Enter whole rupees, like 15000. | සම්පූර්ණ රුපියල් ඇතුළත් කරන්න, උදා. 15000. |
| `quoteForm.errors.atLeast` | Enter at least {amount}. | අවම වශයෙන් {amount} ඇතුළත් කරන්න. |
| `quoteForm.errors.tooLarge` | That price is too large. | එම මිල වැඩියි. |
| `quoteForm.errors.duration` | Enter how long. | කොපමණ කාලයක්දැයි ඇතුළත් කරන්න. |
| `quoteForm.errors.durationRange` | Enter a number from 1 to {max}. | 1 සිට {max} දක්වා අංකයක් ඇතුළත් කරන්න. |
| `quoteForm.errors.unit` | Choose hours, days or weeks. | පැය, දින හෝ සති තෝරන්න. |
| `quoteForm.errors.date` | Choose a date. | දිනයක් තෝරන්න. |
| `quoteForm.errors.datePast` | Choose today or a later date. | අද හෝ පසු දිනයක් තෝරන්න. |
| `quoteForm.errors.dateYear` | Choose a date within a year. | වසරක් ඇතුළත දිනයක් තෝරන්න. |
| `quoteForm.errors.proposal` | Say how you'll do the work. | ඔබ වැඩය කරන ආකාරය කියන්න. |
| `quoteForm.errors.proposalMin` | Write at least {min} characters. | අවම වශයෙන් අකුරු {min}ක් ලියන්න. |
| `quoteForm.loggedOutTitle` | Log in to send a quotation | මිල ගණනක් යැවීමට ඇතුළු වන්න |
| `quoteForm.loggedOutText` | Quotations are sent by FixIT professionals. | මිල ගණන් යවන්නේ FixIT වෘත්තිකයින්. |
| `quoteForm.professionalsOnly` | Quotations are sent by professionals | මිල ගණන් යවන්නේ වෘත්තිකයින් |
| `quoteForm.professionalsOnlyText` | Log in with a professional account to send a quotation. | මිල ගණනක් යැවීමට වෘත්තීය ගිණුමකින් ඇතුළු වන්න. |
| `quoteForm.backToJob` | Back to the job | වැඩය වෙත ආපසු |
| `quoteForm.notTaking` | This job isn't taking quotations | මෙම වැඩය මිල ගණන් භාර ගන්නේ නැත |
| `quoteForm.notTakingText` | It may have been cancelled, or the customer has chosen someone. | එය අවලංගු කර තිබිය හැක, නැතහොත් පාරිභෝගිකයා කෙනෙකු තෝරා ඇත. |
| `quoteForm.cantChange` | Your quotation can't be changed now | ඔබේ මිල ගණන දැන් වෙනස් කළ නොහැක |
| `quoteForm.onHold` | The customer has selected a professional, so quotations are on hold. | පාරිභෝගිකයා වෘත්තිකයෙකු තෝරා ඇති නිසා මිල ගණන් අත්හිටුවා ඇත. |
| `quoteForm.notWaiting` | It's no longer waiting for the customer. | එය තවදුරටත් පාරිභෝගිකයා බලාපොරොත්තුවෙන් නැත. |
| `quoteForm.cantQuote` | You can't quote for this job | ඔබට මෙම වැඩයට මිල දිය නොහැක |
| `quoteForm.filesLimit` | A quotation can have at most {max} files. | මිල ගණනකට උපරිම ගොනු {max}ක් තිබිය හැක. |
| `quoteForm.removeFailed` | We couldn't remove that file. Please try again. | එම ගොනුව ඉවත් කළ නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `quoteForm.saveFailed` | We couldn't save your changes. Please try again. | ඔබේ වෙනස්කම් සුරැකිය නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `quoteForm.sendFailed` | We couldn't send your quotation. Please try again. | ඔබේ මිල ගණන යැවිය නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `quoteForm.changeTitle` | Change your quotation | ඔබේ මිල ගණන වෙනස් කරන්න |
| `quoteForm.sendTitle` | Send a quotation | මිල ගණනක් යවන්න |
| `quoteForm.changeIntro` | The customer sees that you updated it. | ඔබ එය යාවත්කාලීන කළ බව පාරිභෝගිකයාට පෙනේ. |
| `quoteForm.sendIntro` | Your price and plan go to the customer only. | ඔබේ මිල සහ සැලැස්ම යන්නේ පාරිභෝගිකයාට පමණි. |
| `quoteForm.priceAndTime` | Price and time | මිල සහ කාලය |
| `quoteForm.price` | Your price (LKR) | ඔබේ මිල (රු.) |
| `quoteForm.priceHint` | The full price for the job, in whole rupees. | වැඩයේ සම්පූර්ණ මිල, සම්පූර්ණ රුපියල්වලින්. |
| `quoteForm.time` | Time to finish | නිම කිරීමට කාලය |
| `quoteForm.in` | In | ඒකකය |
| `quoteForm.start` | When you can start | ඔබට ආරම්භ කළ හැකි දිනය |
| `quoteForm.how` | How you'll do it | ඔබ එය කරන ආකාරය |
| `quoteForm.plan` | Your plan | ඔබේ සැලැස්ම |
| `quoteForm.planHint` | What you'll do, the materials you'll use and anything the customer should know. | ඔබ කරන දේ, භාවිතා කරන ද්‍රව්‍ය සහ පාරිභෝගිකයා දැනගත යුතු ඕනෑම දෙයක්. |
| `quoteForm.included` | Included in the price | මිලට ඇතුළත් |
| `quoteForm.notIncluded` | Not included | ඇතුළත් නොවේ |
| `quoteForm.needs` | What you need from the customer | ඔබට පාරිභෝගිකයාගෙන් අවශ්‍ය දේ |
| `quoteForm.needsHint` | For example, the water turned off at the main, or parking for a van. | උදාහරණයක් ලෙස, ප්‍රධාන ජල කරාමය වසා තැබීම, හෝ වෑන් රථයකට ඉඩ. |
| `quoteForm.files` | Files | ගොනු |
| `quoteForm.filesHint` | Optional: up to {max} photos of similar work or PDFs such as a cost breakdown, {mb} MB each. | අත්‍යවශ්‍ය නොවේ: සමාන වැඩවල ඡායාරූප හෝ පිරිවැය විස්තර වැනි PDF {max}ක් දක්වා, එකක් MB {mb} දක්වා. |
| `quoteForm.sending` | Sending… | යවමින්… |
| `quoteForm.saveAndAdd.one` | Save and add {count} file | සුරකා ගොනු {count}ක් එක් කරන්න |
| `quoteForm.saveAndAdd.other` | Save and add {count} files | සුරකා ගොනු {count}ක් එක් කරන්න |
| `quoteForm.send` | Send quotation | මිල ගණන යවන්න |
| `quoteForm.theJob` | The job | වැඩය |
| `quoteForm.fromDuration` | From {date} · {duration} | {date} සිට · {duration} |
| `quoteForm.budget` | Budget: {budget} | අයවැය: {budget} |
| `quoteForm.private` | Only the customer sees your quotation. Other professionals never see your price or plan. You can change or withdraw it until the customer chooses. | ඔබේ මිල ගණන දකින්නේ පාරිභෝගිකයා පමණි. වෙනත් වෘත්තිකයින්ට ඔබේ මිල හෝ සැලැස්ම කිසිදා නොපෙනේ. පාරිභෝගිකයා තෝරන තුරු ඔබට එය වෙනස් කිරීමට හෝ ඉල්ලා අස් කර ගැනීමට හැක. |

## compare

| Key | English | Sinhala |
| --- | --- | --- |
| `compare.sorts.received` | Order received | ලැබුණු පිළිවෙළ |
| `compare.sorts.price_low` | Lowest price | අඩුම මිල |
| `compare.sorts.price_high` | Highest price | වැඩිම මිල |
| `compare.sorts.start` | Earliest start | ඉක්මනින්ම ආරම්භය |
| `compare.sorts.time` | Quickest to finish | ඉක්මනින්ම නිම කිරීම |
| `compare.loggedOutText` | The quotations for your jobs are here once you log in. | ඔබ ඇතුළු වූ පසු ඔබේ වැඩවලට ලැබුණු මිල ගණන් මෙහි ඇත. |
| `compare.private` | Quotations are private | මිල ගණන් පෞද්ගලිකයි |
| `compare.privateText` | Only the customer who posted a job sees its quotations. | වැඩයක මිල ගණන් දකින්නේ එය පළ කළ පාරිභෝගිකයා පමණි. |
| `compare.notFound` | We couldn't find this job | අපට මෙම වැඩය සොයාගත නොහැකි විය |
| `compare.goToMyJobs` | Go to my jobs | මගේ වැඩ වෙත යන්න |
| `compare.tabs.running` | In the running | තරගයේ |
| `compare.tabs.shortlist` | Shortlist | කෙටි ලැයිස්තුව |
| `compare.tabs.declined` | Declined | ප්‍රතික්ෂේප කළ |
| `compare.tabs.closed` | Closed | වසා ඇති |
| `compare.yourBudget` | Your budget: {budget} | ඔබේ අයවැය: {budget} |
| `compare.adminNote` | You're seeing these quotations as an admin. | ඔබ මෙම මිල ගණන් දකින්නේ පරිපාලකයෙකු ලෙසයි. |
| `compare.privacyNote` | Prices and plans are private: each professional sees only their own. Nothing is picked for you; you choose. | මිල සහ සැලසුම් පෞද්ගලිකයි: සෑම වෘත්තිකයෙකුටම පෙනෙන්නේ තමන්ගේ ඒවා පමණි. ඔබ වෙනුවෙන් කිසිවක් තෝරන්නේ නැත; ඔබ තෝරන්න. |
| `compare.selected` | You selected {name} for {price}. | ඔබ {price}කට {name} තෝරා ගත්තා. |
| `compare.selectedText` | Next, you both confirm; you add the job's address when you do. The job takes no new quotations meanwhile, and until you both confirm you can change your mind. | ඊළඟට, ඔබ දෙදෙනාම තහවුරු කරන්න; එවිට ඔබ වැඩයේ ලිපිනය එක් කරන්න. මේ අතරතුර වැඩය නව මිල ගණන් භාර ගන්නේ නැත, තවද ඔබ දෙදෙනාම තහවුරු කරන තුරු ඔබට අදහස වෙනස් කළ හැක. |
| `compare.booked` | Booked with {name} for {price}. | {price}කට {name} සමඟ වෙන් කළා. |
| `compare.bookedText` | You both confirmed, so the other quotations are closed. | ඔබ දෙදෙනාම තහවුරු කළ නිසා අනෙක් මිල ගණන් වසා ඇත. |
| `compare.noneYet` | No quotations yet. You'll find them here as professionals send them. | තවම මිල ගණන් නැත. වෘත්තිකයින් ඒවා යවන විට ඔබට මෙහි දැකගත හැක. |
| `compare.sortBy` | Sort by | පෙළගස්වන්න |
| `compare.shortlistEmpty` | Nothing shortlisted yet. Tap the star on a quotation to keep it here. | තවම කෙටි ලැයිස්තුවේ කිසිවක් නැත. මිල ගණනක් මෙහි තබා ගැනීමට එහි තරු ලකුණ ඔබන්න. |
| `compare.noneHere` | No quotations here. | මෙහි මිල ගණන් නැත. |
| `compare.table.caption` | The quotations at a glance | මිල ගණන් එක බැල්මෙන් |
| `compare.table.professional` | Professional | වෘත්තිකයා |
| `compare.table.rating` | Rating | ශ්‍රේණිය |
| `compare.table.price` | Price | මිල |
| `compare.table.time` | Time | කාලය |
| `compare.table.canStart` | Can start | ආරම්භ කළ හැක |
| `compare.table.shortlisted` | Shortlisted | කෙටි ලැයිස්තුවේ |
| `compare.table.lowest` | lowest | අඩුම |
| `compare.card.opensProfile` | (opens their profile in a new tab) | (ඔවුන්ගේ පැතිකඩ නව ටැබයක විවෘත වේ) |
| `compare.card.verified` | Verified | තහවුරු කළ |
| `compare.card.experience` | {experience} experience | අත්දැකීම් {experience} |
| `compare.card.travels` |  · travels |  · ගමන් කරයි |
| `compare.card.portfolio.one` | {count} past job in portfolio | කෘති සංග්‍රහයේ පෙර වැඩ {count}ක් |
| `compare.card.portfolio.other` | {count} past jobs in portfolio | කෘති සංග්‍රහයේ පෙර වැඩ {count}ක් |
| `compare.card.memberSince` | Member since {year} | {year} සිට සාමාජික |
| `compare.card.removeShortlist` | Remove from shortlist | කෙටි ලැයිස්තුවෙන් ඉවත් කරන්න |
| `compare.card.addShortlist` | Add to shortlist | කෙටි ලැයිස්තුවට එක් කරන්න |
| `compare.card.sent` | Sent {date} | {date} යැව්වා |
| `compare.card.updated` | Updated {date} | {date} යාවත්කාලීන කළා |
| `compare.card.plan` | Their plan | ඔවුන්ගේ සැලැස්ම |
| `compare.card.needs` | Needs from you | ඔබෙන් අවශ්‍ය දේ |
| `compare.card.select` | Select | තෝරන්න |
| `compare.card.decline` | Decline | ප්‍රතික්ෂේප කරන්න |
| `compare.card.selectedAnother` | You've selected another professional. Undo that to choose this one. | ඔබ වෙනත් වෘත්තිකයෙකු තෝරා ඇත. මෙය තෝරා ගැනීමට එය අහෝසි කරන්න. |
| `compare.card.selectTitle` | Select {name} for {price}? | {price}කට {name} තෝරා ගන්නවාද? |
| `compare.card.selectText` | The job stops taking new quotations while you both confirm. The others stay as they are, and you can undo this until you both confirm. | ඔබ දෙදෙනාම තහවුරු කරන අතරතුර වැඩය නව මිල ගණන් භාර ගැනීම නවත්වයි. අනෙක් ඒවා එලෙසම පවතී, තවද ඔබ දෙදෙනාම තහවුරු කරන තුරු ඔබට මෙය අහෝසි කළ හැක. |
| `compare.card.selectYes` | Yes, select | ඔව්, තෝරන්න |
| `compare.card.declineTitle` | Decline this quotation? | මෙම මිල ගණන ප්‍රතික්ෂේප කරනවාද? |
| `compare.card.declineText` | {name} will see that you didn't choose it. This can't be undone. | ඔබ එය තෝරා නොගත් බව {name}ට පෙනේ. මෙය අහෝසි කළ නොහැක. |
| `compare.card.declineYes` | Yes, decline | ඔව්, ප්‍රතික්ෂේප කරන්න |
| `compare.card.pleaseWait` | Please wait… | කරුණාකර රැඳී සිටින්න… |
| `compare.card.goBack` | Go back | ආපසු යන්න |
| `compare.card.failed` | That didn't work. Please try again. | එය සාර්ථක නොවුණා. කරුණාකර නැවත උත්සාහ කරන්න. |
| `compare.card.undoing` | Undoing… | අහෝසි කරමින්… |
| `compare.card.undo` | Undo selection | තේරීම අහෝසි කරන්න |

## reviews

| Key | English | Sinhala |
| --- | --- | --- |
| `reviews.areas.quality` | Quality of work | වැඩයේ ගුණාත්මකභාවය |
| `reviews.areas.professionalism` | Professionalism | වෘත්තීයභාවය |
| `reviews.areas.communication` | Communication | සන්නිවේදනය |
| `reviews.areas.punctuality` | Punctuality | කාලානුරූපභාවය |
| `reviews.areas.overall` | Overall satisfaction | සමස්ත තෘප්තිය |
| `reviews.starWords[1]` | Poor | දුර්වලයි |
| `reviews.starWords[2]` | Fair | සාමාන්‍යයි |
| `reviews.starWords[3]` | Good | හොඳයි |
| `reviews.starWords[4]` | Very good | ඉතා හොඳයි |
| `reviews.starWords[5]` | Excellent | විශිෂ්ටයි |
| `reviews.outOf5` | {value} out of 5 stars | තරු 5න් {value} |
| `reviews.noReviews` | No reviews yet | තවම සමාලෝචන නැත |
| `reviews.count.one` | {count} review | සමාලෝචන {count} |
| `reviews.count.other` | {count} reviews | සමාලෝචන {count} |
| `reviews.starOption.one` | {count} star: {word} | තරු {count}: {word} |
| `reviews.starOption.other` | {count} stars: {word} | තරු {count}: {word} |
| `reviews.starsRow.one` | {count} star | තරු {count} |
| `reviews.starsRow.other` | {count} stars | තරු {count} |
| `reviews.overall` | {value} overall | සමස්ත {value} |
| `reviews.edited` | edited | සංස්කරණය කළා |
| `reviews.replyFrom` | Reply from {name} | {name}ගෙන් පිළිතුර |
| `reviews.title` | Reviews | සමාලෝචන |
| `reviews.loadFailed` | Reviews couldn't be loaded. | සමාලෝචන පූරණය කළ නොහැකි විය. |
| `reviews.noneFor` | No reviews yet. Customers rate {name} after each completed job. | තවම සමාලෝචන නැත. සෑම නිම කළ වැඩයකටම පසු පාරිභෝගිකයින් {name} ශ්‍රේණිගත කරයි. |
| `reviews.byStars` | Reviews by overall stars | සමස්ත තරු අනුව සමාලෝචන |
| `reviews.moreFailed` | More reviews couldn't be loaded. | තවත් සමාලෝචන පූරණය කළ නොහැකි විය. |
| `reviews.showMore` | Show more reviews | තවත් සමාලෝචන පෙන්වන්න |
| `reviews.page.loggedOutTitle` | Log in to see the review | සමාලෝචනය බැලීමට ඇතුළු වන්න |
| `reviews.page.loggedOutText` | Completing a job and rating the work are here once you log in. | ඔබ ඇතුළු වූ පසු වැඩය නිම කිරීම සහ ශ්‍රේණිගත කිරීම මෙහි ඇත. |
| `reviews.page.noneHere` | There's no review here yet | තවම මෙහි සමාලෝචනයක් නැත |
| `reviews.page.goToJob` | Go to the job | වැඩය වෙත යන්න |
| `reviews.page.noneHereText` | A job can be reviewed once it's booked with a professional and marked complete. | වෘත්තිකයෙකු සමඟ වෙන් කර නිම කළ ලෙස සලකුණු කළ පසු වැඩයක් සමාලෝචනය කළ හැක. |
| `reviews.page.isDone` | Is the work done? | වැඩය නිම වුණාද? |
| `reviews.page.isDoneText` | When {name} has finished, mark the job complete. Then you can rate their work. | {name} වැඩය අවසන් කළ විට, එය නිම කළ ලෙස සලකුණු කරන්න. ඉන්පසු ඔබට ඔවුන්ගේ වැඩය ශ්‍රේණිගත කළ හැක. |
| `reviews.page.rate` | Rate {name}'s work | {name}ගේ වැඩය ශ්‍රේණිගත කරන්න |
| `reviews.page.rateText` | Your review helps other customers choose with confidence. It appears on {name}'s profile, and they can reply. | ඔබේ සමාලෝචනය අනෙක් පාරිභෝගිකයින්ට විශ්වාසයෙන් තෝරා ගැනීමට උදව් වේ. එය {name}ගේ පැතිකඩේ පෙන්වන අතර, ඔවුන්ට පිළිතුරු දිය හැක. |
| `reviews.page.yours` | Your review | ඔබේ සමාලෝචනය |
| `reviews.page.thanksEdit` | Thanks for rating {name}. You can change your review until {date}. | {name} ශ්‍රේණිගත කළාට ස්තූතියි. {date} දක්වා ඔබට ඔබේ සමාලෝචනය වෙනස් කළ හැක. |
| `reviews.page.thanks` | Thanks for rating {name}. Your review is on their profile. | {name} ශ්‍රේණිගත කළාට ස්තූතියි. ඔබේ සමාලෝචනය ඔවුන්ගේ පැතිකඩේ ඇත. |
| `reviews.page.review` | Review | සමාලෝචනය |
| `reviews.page.cantReview` | This job can't be reviewed. | මෙම වැඩය සමාලෝචනය කළ නොහැක. |
| `reviews.page.reviewedYou` | {name} reviewed your work | {name} ඔබේ වැඩය සමාලෝචනය කළා |
| `reviews.page.onProfileReply` | It's on your public profile. You can post one public reply. | එය ඔබේ පොදු පැතිකඩේ ඇත. ඔබට එක් පොදු පිළිතුරක් පළ කළ හැක. |
| `reviews.page.onProfile` | It's on your public profile. | එය ඔබේ පොදු පැතිකඩේ ඇත. |
| `reviews.page.waiting` | Waiting for the review | සමාලෝචනය බලාපොරොත්තුවෙන් |
| `reviews.page.waitingText` | {name} marked the job complete. We'll let you know when they rate your work. | {name} වැඩය නිම කළ ලෙස සලකුණු කළා. ඔවුන් ඔබේ වැඩය ශ්‍රේණිගත කළ විට අපි ඔබට දන්වන්නෙමු. |
| `reviews.page.notFinished` | Not finished yet | තවම නිම වී නැත |
| `reviews.page.notFinishedText` | Once you've done the work, {name} marks the job complete and can rate it. | ඔබ වැඩය කළ පසු, {name} එය නිම කළ ලෙස සලකුණු කර ශ්‍රේණිගත කළ හැක. |
| `reviews.page.adminText` | {customer}'s review of {worker}. | {worker} පිළිබඳ {customer}ගේ සමාලෝචනය. |
| `reviews.page.noneYet` | No review yet. | තවම සමාලෝචනයක් නැත. |
| `reviews.page.completed` | Completed {date} | {date} නිම කළා |
| `reviews.page.whatYouWrote` | What you wrote | ඔබ ලියූ දේ |
| `reviews.page.theReview` | The review | සමාලෝචනය |
| `reviews.page.change` | Change your review | ඔබේ සමාලෝචනය වෙනස් කරන්න |
| `reviews.page.opensLater` | Reviews open once the job is marked complete. | වැඩය නිම කළ ලෙස සලකුණු කළ පසු සමාලෝචන විවෘත වේ. |
| `reviews.page.yourCustomer` | Your customer | ඔබේ පාරිභෝගිකයා |
| `reviews.page.theProfessional` | The professional | වෘත්තිකයා |
| `reviews.page.seeProfile` | See their profile | ඔවුන්ගේ පැතිකඩ බලන්න |
| `reviews.page.theirProfile` | Their profile | ඔවුන්ගේ පැතිකඩ |
| `reviews.complete.title` | Mark the job complete | වැඩය නිම කළ ලෙස සලකුණු කරන්න |
| `reviews.complete.failed` | We couldn't mark it complete. Please try again. | එය නිම කළ ලෙස සලකුණු කළ නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `reviews.complete.ask` | Has {name} finished the work to your satisfaction? This can't be undone. | {name} ඔබ සෑහීමට පත් වන පරිදි වැඩය අවසන් කළාද? මෙය අහෝසි කළ නොහැක. |
| `reviews.complete.yes` | Yes, it's done | ඔව්, නිම වුණා |
| `reviews.complete.notYet` | Not yet | තවම නැත |
| `reviews.complete.text` | Once the work is finished, mark the job complete. We'll tell {name}, and you can rate their work. | වැඩය අවසන් වූ පසු, එය නිම කළ ලෙස සලකුණු කරන්න. අපි {name}ට දන්වන අතර, ඔබට ඔවුන්ගේ වැඩය ශ්‍රේණිගත කළ හැක. |
| `reviews.complete.button` | Mark as complete | නිම කළ ලෙස සලකුණු කරන්න |
| `reviews.form.chooseStars` | Choose 1 to 5 stars. | තරු 1 සිට 5 දක්වා තෝරන්න. |
| `reviews.form.rateAll` | Rate each of the five areas. | ක්ෂේත්‍ර පහම ශ්‍රේණිගත කරන්න. |
| `reviews.form.saveFailed` | We couldn't save your review. Please try again. | ඔබේ සමාලෝචනය සුරැකිය නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `reviews.form.comment` | Tell others about the work | වැඩය ගැන අනෙක් අයට කියන්න |
| `reviews.form.commentHint` | What went well, and what could have been better | හොඳින් සිදු වූ දේ සහ වඩා හොඳ විය හැකිව තිබූ දේ |
| `reviews.form.shown` | Shown on {name}'s profile with your first name and last initial. You can change it for {days} days after posting. | ඔබේ මුල් නම සහ වාසගමේ මුල් අකුර සමඟ {name}ගේ පැතිකඩේ පෙන්වයි. පළ කර දින {days}ක් තුළ ඔබට එය වෙනස් කළ හැක. |
| `reviews.form.post` | Post review | සමාලෝචනය පළ කරන්න |
| `reviews.reply.tooShort` | Write a short reply first. | පළමුව කෙටි පිළිතුරක් ලියන්න. |
| `reviews.reply.failed` | We couldn't post your reply. Please try again. | ඔබේ පිළිතුර පළ කළ නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `reviews.reply.title` | Reply publicly | පොදුවේ පිළිතුරු දෙන්න |
| `reviews.reply.label` | Your reply | ඔබේ පිළිතුර |
| `reviews.reply.hint` | Shown under the review on your profile. You can reply once. | ඔබේ පැතිකඩේ සමාලෝචනයට යටින් පෙන්වයි. ඔබට එක් වරක් පිළිතුරු දිය හැක. |
| `reviews.reply.posting` | Posting… | පළ කරමින්… |
| `reviews.reply.post` | Post reply | පිළිතුර පළ කරන්න |
| `reviews.hiddenYours` | FixIT has hidden this. Other people don't see it. Reason: {reason} | FixIT මෙය සඟවා ඇත. අන් අයට එය නොපෙනේ. හේතුව: {reason} |
| `reviews.hiddenReview` | FixIT has hidden this review. It isn't public and doesn't count in the rating. | FixIT මෙම සමාලෝචනය සඟවා ඇත. එය පොදුවේ නොපෙනෙන අතර ශ්‍රේණියට ගණන් නොගැනේ. |
| `reviews.hiddenReply` | FixIT has hidden the reply. | FixIT පිළිතුර සඟවා ඇත. |

## time

| Key | English | Sinhala |
| --- | --- | --- |
| `time.justNow` | just now | දැන් |
| `time.minutesAgo` | {count} min ago | මිනිත්තු {count}කට පෙර |
| `time.hoursAgo` | {count} h ago | පැය {count}කට පෙර |
| `time.yesterday` | yesterday | ඊයේ |
| `time.today` | Today | අද |
| `time.yesterdayHeading` | Yesterday | ඊයේ |
| `time.dayAtTime` | {day}, {time} | {day}, {time} |

## work

| Key | English | Sinhala |
| --- | --- | --- |
| `work.visitAt` | {day} at {time} | {day} {time}ට |
| `work.outcomes.complete` | The job is complete | වැඩය නිම කර ඇත |
| `work.outcomes.revise` | Sent back for more work | තවත් වැඩ සඳහා ආපසු යැව්වා |
| `work.outcomes.cancel` | The job is cancelled | වැඩය අවලංගු කර ඇත |
| `work.timeline.booked` | Booked: both sides confirmed | වෙන් කළා: දෙපාර්ශවයම තහවුරු කළා |
| `work.timeline.visit_scheduled` | {who} set the visit for {visit} | {who} පැමිණීම {visit} ලෙස සැකසුවා |
| `work.timeline.visit_rescheduled` | {who} changed the visit to {visit} | {who} පැමිණීම {visit} ලෙස වෙනස් කළා |
| `work.timeline.work_started` | {who} started work | {who} වැඩය ආරම්භ කළා |
| `work.timeline.work_restarted` | {who} started on the changes | {who} වෙනස්කම් ආරම්භ කළා |
| `work.timeline.update` | {who} posted an update | {who} යාවත්කාලීනයක් පළ කළා |
| `work.timeline.work_submitted` | {who} submitted the finished work | {who} නිම කළ වැඩය ඉදිරිපත් කළා |
| `work.timeline.revision_requested` | {who} asked for changes | {who} වෙනස්කම් ඉල්ලුවා |
| `work.timeline.work_approved` | {who} approved the work | {who} වැඩය අනුමත කළා |
| `work.timeline.marked_complete` | {who} marked the job complete | {who} වැඩය නිම කළ ලෙස සලකුණු කළා |
| `work.timeline.dispute_opened` | {who} opened a dispute | {who} පැමිණිල්ලක් ඉදිරිපත් කළා |
| `work.timeline.dispute_statement` | {who} added to the dispute | {who} පැමිණිල්ලට එක් කළා |
| `work.timeline.dispute_decided` | {who} settled the dispute | {who} පැමිණිල්ල විසඳුවා |
| `work.timeline.empty` | Nothing yet. | තවම කිසිවක් නැත. |
| `work.timeline.cancelled_by_admin` | {who} cancelled the job | {who} වැඩය අවලංගු කළා |
| `work.note.addPhotos` | Add photos | ඡායාරූප එක් කරන්න |
| `work.note.tooBig` | {name} is over {mb} MB. | {name} MB {mb} ඉක්මවයි. |
| `work.note.tooMany` | You can add up to {max} files. | ඔබට ගොනු {max}ක් දක්වා එක් කළ හැක. |
| `work.note.minChars` | Write at least {min} characters. | අවම වශයෙන් අකුරු {min}ක් ලියන්න. |
| `work.note.required` | This is required. | මෙය අවශ්‍යයි. |
| `work.note.writeOrAdd` | Write something or add a photo. | යමක් ලියන්න හෝ ඡායාරූපයක් එක් කරන්න. |
| `work.note.failed` | That didn't go through. Please try again. | එය සාර්ථක නොවුණා. කරුණාකර නැවත උත්සාහ කරන්න. |
| `work.note.filesHint` | Up to {max} photos or PDFs, {mb} MB each. Only the two of you and the FixIT team can see them. | ඡායාරූප හෝ PDF {max}ක් දක්වා, එකක් MB {mb} දක්වා. ඒවා දැකිය හැක්කේ ඔබ දෙදෙනාට සහ FixIT කණ්ඩායමට පමණි. |
| `work.note.sending` | Sending… | යවමින්… |
| `work.page.loggedOutTitle` | Log in to see the job's progress | වැඩයේ ප්‍රගතිය බැලීමට ඇතුළු වන්න |
| `work.page.loggedOutText` | The visit, updates from your professional and checking the work are here once you log in. | ඔබ ඇතුළු වූ පසු පැමිණීම, ඔබේ වෘත්තිකයාගේ යාවත්කාලීන සහ වැඩය පරීක්ෂා කිරීම මෙහි ඇත. |
| `work.page.nothingYet` | Nothing to show here yet | තවම මෙහි පෙන්වීමට කිසිවක් නැත |
| `work.page.nothingYetText` | A job's progress is here once it's booked with a professional. | වෘත්තිකයෙකු සමඟ වෙන් කළ පසු වැඩයේ ප්‍රගතිය මෙහි ඇත. |
| `work.page.disputeOpen` | Dispute open | පැමිණිල්ල විවෘතයි |
| `work.page.disputeAdmin` | Read both sides and the evidence, ask for more if you need it, then decide. | දෙපාර්ශවයම සහ සාක්ෂි කියවා, අවශ්‍ය නම් තවත් ඉල්ලා, ඉන්පසු තීරණය කරන්න. |
| `work.page.disputeSides` | The FixIT team is looking into it. Add your side and any photos below. Nothing else can change on the job until it's settled. | FixIT කණ්ඩායම එය සොයා බලමින් සිටී. ඔබේ පැත්ත සහ ඡායාරූප පහතින් එක් කරන්න. එය විසඳන තුරු වැඩයේ වෙනත් කිසිවක් වෙනස් කළ නොහැක. |
| `work.page.complete` | Job complete | වැඩය නිම කළා |
| `work.page.completeCustomer` | Thanks for using FixIT. Rate {worker}'s work to help other customers choose. | FixIT භාවිතා කළාට ස්තූතියි. අනෙක් පාරිභෝගිකයින්ට තෝරා ගැනීමට උදව් වන ලෙස {worker}ගේ වැඩය ශ්‍රේණිගත කරන්න. |
| `work.page.completeWorker` | Well done. {customer} can now rate your work. | හොඳින් කළා. {customer}ට දැන් ඔබේ වැඩය ශ්‍රේණිගත කළ හැක. |
| `work.page.completeAdmin` | This job is complete. | මෙම වැඩය නිම කර ඇත. |
| `work.page.cancelled` | Job cancelled | වැඩය අවලංගු කළා |
| `work.page.cancelledText` | This job was cancelled. | මෙම වැඩය අවලංගු කරන ලදී. |
| `work.page.visitHeading` | Visit: {visit} | පැමිණීම: {visit} |
| `work.page.worker.assigned` | Set the visit | පැමිණීම සකසන්න |
| `work.page.worker.assignedText` | Choose when you'll come. We'll tell {customer}. | ඔබ එන වේලාව තෝරන්න. අපි {customer}ට දන්වන්නෙමු. |
| `work.page.worker.scheduledText` | Start the work when you arrive. Until then you can still change the visit. | ඔබ පැමිණි විට වැඩය ආරම්භ කරන්න. එතෙක් ඔබට පැමිණීම වෙනස් කළ හැක. |
| `work.page.worker.inProgress` | Work in progress | වැඩය සිදු වෙමින් |
| `work.page.worker.inProgressText` | Post updates with photos as you go. When you've finished, submit the work for {customer} to check. | ඔබ වැඩ කරන අතරතුර ඡායාරූප සමඟ යාවත්කාලීන පළ කරන්න. අවසන් වූ විට, {customer}ට පරීක්ෂා කිරීමට වැඩය ඉදිරිපත් කරන්න. |
| `work.page.worker.awaiting` | Waiting for {customer} to check | {customer} පරීක්ෂා කරන තුරු |
| `work.page.worker.awaitingText` | They'll approve the work or ask for changes. We'll let you know. | ඔවුන් වැඩය අනුමත කරයි, නැතහොත් වෙනස්කම් ඉල්ලයි. අපි ඔබට දන්වන්නෙමු. |
| `work.page.worker.revision` | Changes asked for | වෙනස්කම් ඉල්ලා ඇත |
| `work.page.worker.revisionText` | {customer} asked for changes. Start on them, then submit the work again. | {customer} වෙනස්කම් ඉල්ලුවා. ඒවා ආරම්භ කර, නැවත වැඩය ඉදිරිපත් කරන්න. |
| `work.page.customer.assigned` | Waiting for the visit date | පැමිණීමේ දිනය බලාපොරොත්තුවෙන් |
| `work.page.customer.assignedText` | {worker} will set the date and time of the visit. We'll let you know. | {worker} පැමිණීමේ දිනය සහ වේලාව සකසනු ඇත. අපි ඔබට දන්වන්නෙමු. |
| `work.page.customer.scheduledText` | {worker} will come then. Their updates will appear here. | {worker} එවිට පැමිණෙනු ඇත. ඔවුන්ගේ යාවත්කාලීන මෙහි පෙන්වනු ඇත. |
| `work.page.customer.inProgress` | {worker} is working on it | {worker} එහි වැඩ කරමින් |
| `work.page.customer.inProgressText` | Their updates appear below. When they finish, you'll check the work. | ඔවුන්ගේ යාවත්කාලීන පහතින් පෙන්වයි. ඔවුන් අවසන් කළ විට, ඔබ වැඩය පරීක්ෂා කරන්න. |
| `work.page.customer.awaiting` | Check the work | වැඩය පරීක්ෂා කරන්න |
| `work.page.customer.awaitingText` | {worker} says it's finished. Approve it, or ask for changes. | {worker} එය නිම බව කියයි. එය අනුමත කරන්න, නැතහොත් වෙනස්කම් ඉල්ලන්න. |
| `work.page.customer.revision` | Changes asked for | වෙනස්කම් ඉල්ලා ඇත |
| `work.page.customer.revisionText` | {worker} will make the changes and submit the work again. | {worker} වෙනස්කම් කර නැවත වැඩය ඉදිරිපත් කරනු ඇත. |
| `work.page.progress` | Job progress | වැඩයේ ප්‍රගතිය |
| `work.page.progressText` | {customer}'s job with {worker}. | {worker} සමඟ {customer}ගේ වැඩය. |
| `work.page.finishedAlready` | Finished already? | දැනටමත් නිමද? |
| `work.page.finishedAlreadyText` | If {worker} has finished and there's nothing to check, you can mark the job complete yourself. | {worker} අවසන් කර පරීක්ෂා කිරීමට කිසිවක් නැත්නම්, ඔබටම වැඩය නිම කළ ලෙස සලකුණු කළ හැක. |
| `work.page.rateCustomer` | How did {worker} do? Your review appears on their profile. | {worker} කෙසේ කළාද? ඔබේ සමාලෝචනය ඔවුන්ගේ පැතිකඩේ පෙන්වයි. |
| `work.page.rateWorker` | See {customer}'s rating of your work, and reply. | ඔබේ වැඩයට {customer} දුන් ශ්‍රේණිය බලා, පිළිතුරු දෙන්න. |
| `work.page.rateButton` | Rate the work | වැඩය ශ්‍රේණිගත කරන්න |
| `work.page.seeReview` | See the review | සමාලෝචනය බලන්න |
| `work.page.addNoteAdmin` | Add a note for both sides | දෙපාර්ශවයටම සටහනක් එක් කරන්න |
| `work.page.addToDispute` | Add to the dispute | පැමිණිල්ලට එක් කරන්න |
| `work.page.yourNote` | Your note | ඔබේ සටහන |
| `work.page.yourStatement` | Your statement | ඔබේ ප්‍රකාශය |
| `work.page.noteHintAdmin` | Both sides will see it, from the FixIT team. | FixIT කණ්ඩායමෙන් ලෙස දෙපාර්ශවයටම එය පෙනේ. |
| `work.page.noteHintSide` | Both the other side and the FixIT team will see it. | අනෙක් පාර්ශවයට සහ FixIT කණ්ඩායමට එය පෙනේ. |
| `work.page.addEvidence` | Add evidence | සාක්ෂි එක් කරන්න |
| `work.page.postUpdate` | Post an update | යාවත්කාලීනයක් පළ කරන්න |
| `work.page.updateLabel` | What have you done so far? | ඔබ මෙතෙක් කළේ කුමක්ද? |
| `work.page.updateHint` | {customer} sees each update straight away. | {customer}ට සෑම යාවත්කාලීනයක්ම වහාම පෙනේ. |
| `work.page.postUpdateButton` | Post update | යාවත්කාලීනය පළ කරන්න |
| `work.page.happened` | What's happened | සිදු වූ දේ |
| `work.schedule.chooseDate` | Choose a date. | දිනයක් තෝරන්න. |
| `work.schedule.datePast` | Choose today or a later date. | අද හෝ පසු දිනයක් තෝරන්න. |
| `work.schedule.chooseTime` | Choose a time. | වේලාවක් තෝරන්න. |
| `work.schedule.failed` | We couldn't save the visit. Please try again. | පැමිණීම සුරැකිය නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `work.schedule.change` | Change the visit | පැමිණීම වෙනස් කරන්න |
| `work.schedule.changeText` | Need another day or time? You can change it until you start. {customer} will be told. | වෙනත් දිනයක් හෝ වේලාවක් අවශ්‍යද? ඔබ ආරම්භ කරන තුරු එය වෙනස් කළ හැක. {customer}ට දන්වනු ඇත. |
| `work.schedule.when` | When will you come? | ඔබ එන්නේ කවදාද? |
| `work.schedule.date` | Date | දිනය |
| `work.schedule.time` | Time | වේලාව |
| `work.schedule.note` | Note for the customer | පාරිභෝගිකයාට සටහනක් |
| `work.schedule.noteHint` | For example, what to have ready | උදාහරණයක් ලෙස, සූදානම් කර තැබිය යුතු දේ |
| `work.schedule.saveNew` | Save the new time | නව වේලාව සුරකින්න |
| `work.schedule.set` | Set the visit | පැමිණීම සකසන්න |
| `work.step.failed` | That didn't go through. Please try again. | එය සාර්ථක නොවුණා. කරුණාකර නැවත උත්සාහ කරන්න. |
| `work.step.startChanges` | Start on the changes | වෙනස්කම් ආරම්භ කරන්න |
| `work.step.start` | Start the work | වැඩය ආරම්භ කරන්න |
| `work.step.startChangesText` | When you begin the changes {customer} asked for, let them know here. | {customer} ඉල්ලූ වෙනස්කම් ඔබ ආරම්භ කරන විට, මෙහි ඔවුන්ට දන්වන්න. |
| `work.step.startText` | When you arrive and begin, let {customer} know here. | ඔබ පැමිණ ආරම්භ කරන විට, මෙහි {customer}ට දන්වන්න. |
| `work.step.starting` | Starting… | ආරම්භ කරමින්… |
| `work.step.finished` | Finished? | නිම කළාද? |
| `work.step.whatDid` | What did you do? | ඔබ කළේ කුමක්ද? |
| `work.step.whatDidHint` | A short summary, with photos of the finished work | නිම කළ වැඩයේ ඡායාරූප සමඟ කෙටි සාරාංශයක් |
| `work.step.submitForChecking` | Submit for checking | පරීක්ෂාවට ඉදිරිපත් කරන්න |
| `work.step.submitText` | When the work is done, submit it. {customer} will check it and approve it or ask for changes. | වැඩය නිම වූ විට, එය ඉදිරිපත් කරන්න. {customer} එය පරීක්ෂා කර අනුමත කරයි, නැතහොත් වෙනස්කම් ඉල්ලයි. |
| `work.step.submit` | Submit the finished work | නිම කළ වැඩය ඉදිරිපත් කරන්න |
| `work.step.askChanges` | Ask for changes | වෙනස්කම් ඉල්ලන්න |
| `work.step.whatChange` | What needs changing? | වෙනස් කළ යුත්තේ කුමක්ද? |
| `work.step.whatChangeHint` | Be specific, and add photos if they help. {worker} will make the changes and submit again. | නිශ්චිතව කියන්න, උදව් වේ නම් ඡායාරූප එක් කරන්න. {worker} වෙනස්කම් කර නැවත ඉදිරිපත් කරනු ඇත. |
| `work.step.sendToPro` | Send to the professional | වෘත්තිකයාට යවන්න |
| `work.step.checkWork` | Check the work | වැඩය පරීක්ෂා කරන්න |
| `work.step.approveAsk` | Are you happy with {worker}'s work? Approving completes the job and can't be undone. | {worker}ගේ වැඩය ගැන ඔබ සතුටුද? අනුමත කිරීමෙන් වැඩය නිම වන අතර එය අහෝසි කළ නොහැක. |
| `work.step.approving` | Approving… | අනුමත කරමින්… |
| `work.step.approveYes` | Yes, approve the work | ඔව්, වැඩය අනුමත කරන්න |
| `work.step.submitted` | {worker} submitted the finished work. Look at their note and photos below, and at the work itself. | {worker} නිම කළ වැඩය ඉදිරිපත් කළා. පහත ඔවුන්ගේ සටහන සහ ඡායාරූප ද, වැඩය ද බලන්න. |
| `work.step.submittedOn` | {worker} submitted the finished work on {date}. Look at their note and photos below, and at the work itself. | {worker} {date} නිම කළ වැඩය ඉදිරිපත් කළා. පහත ඔවුන්ගේ සටහන සහ ඡායාරූප ද, වැඩය ද බලන්න. |
| `work.step.approve` | Approve the work | වැඩය අනුමත කරන්න |
| `work.visit.title` | The visit | පැමිණීම |
| `work.visit.started` | Work started {date} | {date} වැඩය ආරම්භ කළා |
| `work.people.customer` | Customer: {name} | පාරිභෝගිකයා: {name} |
| `work.people.allDisputes` | All disputes | සියලු පැමිණිලි |
| `work.dispute.wrong` | Something wrong? | යමක් වැරදිද? |
| `work.dispute.whatWrong` | What went wrong? | වැරදුණේ කුමක්ද? |
| `work.dispute.whatWrongHint` | Explain what happened and what you'd like. The other side and the FixIT team will see it. While the dispute is open, the job is on hold. | සිදු වූ දේ සහ ඔබට අවශ්‍ය දේ පැහැදිලි කරන්න. අනෙක් පාර්ශවයට සහ FixIT කණ්ඩායමට එය පෙනේ. පැමිණිල්ල විවෘතව ඇති අතරතුර වැඩය අත්හිටුවා ඇත. |
| `work.dispute.open` | Open a dispute | පැමිණිල්ලක් ඉදිරිපත් කරන්න |
| `work.dispute.openText` | Try sorting it out in the messages first. If you can't agree, open a dispute and the FixIT team will decide. | පළමුව පණිවිඩවලින් එය විසඳා ගැනීමට උත්සාහ කරන්න. එකඟ විය නොහැකි නම්, පැමිණිල්ලක් ඉදිරිපත් කරන්න, FixIT කණ්ඩායම තීරණය කරනු ඇත. |
| `work.dispute.openedOn` | {name} opened it on {date}. Statements and evidence from both sides are in the timeline below. The FixIT team will decide whether the job is complete, goes back for more work, or is cancelled. | {name} එය {date} ඉදිරිපත් කළා. දෙපාර්ශවයේම ප්‍රකාශ සහ සාක්ෂි පහත කාලරේඛාවේ ඇත. වැඩය නිමද, තවත් වැඩ සඳහා ආපසු යනවාද, නැතහොත් අවලංගුද යන්න FixIT කණ්ඩායම තීරණය කරනු ඇත. |
| `work.dispute.settled` | Dispute settled: {outcome} | පැමිණිල්ල විසඳුවා: {outcome} |
| `work.dispute.settledOn` | Dispute settled on {date}: {outcome} | පැමිණිල්ල {date} විසඳුවා: {outcome} |
| `work.decide.outcomes.complete` | Complete the job | වැඩය නිම කරන්න |
| `work.decide.outcomes.revise` | Send back for more work | තවත් වැඩ සඳහා ආපසු යවන්න |
| `work.decide.outcomes.cancel` | Cancel the job | වැඩය අවලංගු කරන්න |
| `work.decide.hints.complete` | The work is done well enough. The customer can then review the professional. | වැඩය ප්‍රමාණවත් ලෙස හොඳින් කර ඇත. එවිට පාරිභෝගිකයාට වෘත්තිකයා සමාලෝචනය කළ හැක. |
| `work.decide.hints.revise` | The professional starts again on what's needed, then submits for checking. | වෘත්තිකයා අවශ්‍ය දේ නැවත ආරම්භ කර, පරීක්ෂාවට ඉදිරිපත් කරයි. |
| `work.decide.hints.cancel` | The job ends here and the chat closes. | වැඩය මෙතැනින් අවසන් වන අතර කතාබහ වැසේ. |
| `work.decide.chooseOutcome` | Choose what happens to the job. | වැඩයට සිදු වන්නේ කුමක්දැයි තෝරන්න. |
| `work.decide.failed` | We couldn't save the decision. Please try again. | තීරණය සුරැකිය නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `work.decide.title` | Decide the dispute | පැමිණිල්ල තීරණය කරන්න |
| `work.decide.what` | What happens to the job? | වැඩයට සිදු වන්නේ කුමක්ද? |
| `work.decide.reasons` | Your decision and the reasons | ඔබේ තීරණය සහ හේතු |
| `work.decide.reasonsHint` | Both sides will read this. | දෙපාර්ශවයම මෙය කියවනු ඇත. |
| `work.decide.record` | Record the decision | තීරණය සටහන් කරන්න |

## confirm

| Key | English | Sinhala |
| --- | --- | --- |
| `confirm.loggedOutTitle` | Log in to confirm the booking | වෙන් කිරීම තහවුරු කිරීමට ඇතුළු වන්න |
| `confirm.loggedOutText` | Confirming a job, and the contact details that come with it, are here once you log in. | ඔබ ඇතුළු වූ පසු වැඩයක් තහවුරු කිරීම සහ ඒ සමඟ එන සම්බන්ධතා විස්තර මෙහි ඇත. |
| `confirm.nothing` | There's nothing to confirm here | මෙහි තහවුරු කිරීමට කිසිවක් නැත |
| `confirm.nothingText` | Either nobody has been selected for this job, or the selection changed. | මෙම වැඩයට කිසිවෙකු තෝරා නැත, නැතහොත් තේරීම වෙනස් විය. |
| `confirm.booked` | Booked | වෙන් කළා |
| `confirm.cancelled` | This job was cancelled | මෙම වැඩය අවලංගු කරන ලදී |
| `confirm.confirmBooking` | Confirm the booking | වෙන් කිරීම තහවුරු කරන්න |
| `confirm.bookedAdmin` | {customer} and {worker} both confirmed this job. | {customer} සහ {worker} දෙදෙනාම මෙම වැඩය තහවුරු කළා. |
| `confirm.bookedYou` | You and {other} have both confirmed. Here's how to reach each other. | ඔබ සහ {other} දෙදෙනාම තහවුරු කළා. එකිනෙකා සම්බන්ධ කර ගන්නා ආකාරය මෙන්න. |
| `confirm.workerIntro` | The customer chose your quotation. Confirm to take the job on these terms, or turn it down. | පාරිභෝගිකයා ඔබේ මිල ගණන තෝරා ගත්තා. මෙම කොන්දේසි මත වැඩය භාර ගැනීමට තහවුරු කරන්න, නැතහොත් එය ප්‍රතික්ෂේප කරන්න. |
| `confirm.customerIntro` | You chose {worker}. You both confirm the terms below; then the job is booked and you can see each other's contact details. | ඔබ {worker} තෝරා ගත්තා. ඔබ දෙදෙනාම පහත කොන්දේසි තහවුරු කරන්න; ඉන්පසු වැඩය වෙන් වන අතර ඔබට එකිනෙකාගේ සම්බන්ධතා විස්තර දැකිය හැක. |
| `confirm.adminIntro` | You're seeing this confirmation as an admin. | ඔබ මෙම තහවුරු කිරීම දකින්නේ පරිපාලකයෙකු ලෙසයි. |
| `confirm.youCustomer` | You (customer) | ඔබ (පාරිභෝගිකයා) |
| `confirm.nameCustomer` | {name} (customer) | {name} (පාරිභෝගිකයා) |
| `confirm.youWorker` | You (professional) | ඔබ (වෘත්තිකයා) |
| `confirm.nameWorker` | {name} (professional) | {name} (වෘත්තිකයා) |
| `confirm.agreed` | What you agreed | ඔබ එකඟ වූ දේ |
| `confirm.agreeing` | What you're agreeing to | ඔබ එකඟ වන දේ |
| `confirm.summary` | {duration} to finish · can start {date} | නිම කිරීමට {duration} · {date} ආරම්භ කළ හැක |
| `confirm.plan` | The plan | සැලැස්ම |
| `confirm.privateNote` | The exact address and phone numbers are shared only once you have both confirmed. | නිශ්චිත ලිපිනය සහ දුරකථන අංක බෙදා ගන්නේ ඔබ දෙදෙනාම තහවුරු කළ පසු පමණි. |
| `confirm.confirmedOn` | Confirmed {date} | {date} තහවුරු කළා |
| `confirm.notConfirmed` | Not confirmed yet | තවම තහවුරු කර නැත |
| `confirm.addressRequired` | Enter the address where the work is. | වැඩය ඇති ලිපිනය ඇතුළත් කරන්න. |
| `confirm.addressShort` | Add a bit more: house number, street and town. | තව ටිකක් එක් කරන්න: නිවසේ අංකය, වීදිය සහ නගරය. |
| `confirm.failed` | We couldn't confirm just now. Please try again. | මේ මොහොතේ තහවුරු කළ නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `confirm.addAddress` | Confirm and add the address | තහවුරු කර ලිපිනය එක් කරන්න |
| `confirm.whereText` | Where should {worker} come? Only they see it, and only once you've both confirmed. | {worker} පැමිණිය යුත්තේ කොතැනටද? එය දකින්නේ ඔවුන් පමණි, ඒ ද ඔබ දෙදෙනාම තහවුරු කළ පසු පමණි. |
| `confirm.address` | Exact address | නිශ්චිත ලිපිනය |
| `confirm.addressHint` | House number, street, town | නිවසේ අංකය, වීදිය, නගරය |
| `confirm.access` | Directions or access notes | මඟ පෙන්වීම් හෝ ඇතුළු වීමේ සටහන් |
| `confirm.accessHint` | Gate colour, parking, who to ask for | ගේට්ටුවේ පාට, වාහන නැවැත්වීම, විමසිය යුත්තේ කාගෙන්ද |
| `confirm.confirming` | Confirming… | තහවුරු කරමින්… |
| `confirm.confirmFor` | Confirm for {price} | {price}කට තහවුරු කරන්න |
| `confirm.youConfirmed` | You've confirmed | ඔබ තහවුරු කළා |
| `confirm.upToWorker` | Now it's up to {worker}. We'll let you know as soon as they confirm. | දැන් තීරණය {worker}ගේ. ඔවුන් තහවුරු කළ වහාම අපි ඔබට දන්වන්නෙමු. |
| `confirm.chooseElse` | Choose someone else | වෙනත් අයෙකු තෝරන්න |
| `confirm.undoTitle` | Undo choosing {worker}? | {worker} තෝරා ගැනීම අහෝසි කරනවාද? |
| `confirm.undoText` | The job takes quotations again and you can choose another. Anything you've confirmed is forgotten. | වැඩය නැවත මිල ගණන් භාර ගන්නා අතර ඔබට වෙනත් අයෙකු තෝරා ගත හැක. ඔබ තහවුරු කළ ඕනෑම දෙයක් අමතක වේ. |
| `confirm.undoYes` | Yes, undo | ඔව්, අහෝසි කරන්න |
| `confirm.takeJob` | Take the job? | වැඩය භාර ගන්නවාද? |
| `confirm.takeText` | By confirming, you agree to do this job for {price}, starting {date}, as in your quotation. | තහවුරු කිරීමෙන්, ඔබේ මිල ගණනේ පරිදි {date} සිට {price}කට මෙම වැඩය කිරීමට ඔබ එකඟ වේ. |
| `confirm.alreadyConfirmed` |  The customer has already confirmed, so the job is booked as soon as you do. |  පාරිභෝගිකයා දැනටමත් තහවුරු කර ඇති නිසා, ඔබ තහවුරු කළ වහාම වැඩය වෙන් වේ. |
| `confirm.confirmJob` | Confirm the job | වැඩය තහවුරු කරන්න |
| `confirm.upToCustomer` | Now it's up to the customer. We'll let you know as soon as they confirm; you'll get the address and phone number then. | දැන් තීරණය පාරිභෝගිකයාගේ. ඔවුන් තහවුරු කළ වහාම අපි ඔබට දන්වන්නෙමු; එවිට ඔබට ලිපිනය සහ දුරකථන අංකය ලැබේ. |
| `confirm.turnDownTitle` | Turn this job down? | මෙම වැඩය ප්‍රතික්ෂේප කරනවාද? |
| `confirm.turnDownText` | The customer is told and can choose someone else. You can't quote for this job again. | පාරිභෝගිකයාට දන්වන අතර ඔවුන්ට වෙනත් අයෙකු තෝරා ගත හැක. ඔබට නැවත මෙම වැඩයට මිල දිය නොහැක. |
| `confirm.turnDownYes` | Yes, turn it down | ඔව්, ප්‍රතික්ෂේප කරන්න |
| `confirm.why` | Tell the customer why | හේතුව පාරිභෝගිකයාට කියන්න |
| `confirm.turnDown` | Turn the job down | වැඩය ප්‍රතික්ෂේප කරන්න |
| `confirm.yourProfessional` | Your professional | ඔබේ වෘත්තිකයා |
| `confirm.customer` | Customer | පාරිභෝගිකයා |
| `confirm.professional` | Professional | වෘත්තිකයා |
| `confirm.also` | Also: {name} | තවද: {name} |
| `confirm.where` | Where the work is | වැඩය ඇති ස්ථානය |
| `confirm.message` | Message {name} | {name}ට පණිවිඩයක් |

## chat

| Key | English | Sinhala |
| --- | --- | --- |
| `chat.loggedOutTitle` | Log in to see your messages | ඔබේ පණිවිඩ බැලීමට ඇතුළු වන්න |
| `chat.loggedOutText` | Your chats with customers and professionals are here once you log in. | ඔබ ඇතුළු වූ පසු පාරිභෝගිකයින් සහ වෘත්තිකයින් සමඟ ඔබේ කතාබහ මෙහි ඇත. |
| `chat.private` | Chats are private | කතාබහ පෞද්ගලිකයි |
| `chat.privateText` | Only a job's customer and its confirmed professional can see their chat. | කතාබහ දැකිය හැක්කේ වැඩයේ පාරිභෝගිකයාට සහ තහවුරු කළ වෘත්තිකයාට පමණි. |
| `chat.title` | Messages | පණිවිඩ |
| `chat.choose` | Choose a chat to read it. | කියවීමට කතාබහක් තෝරන්න. |
| `chat.noChats` | No chats yet. A chat opens when you and the other side have both confirmed a job. | තවම කතාබහ නැත. ඔබ සහ අනෙක් පාර්ශවය වැඩයක් තහවුරු කළ විට කතාබහක් විවෘත වේ. |
| `chat.noMessages` | No messages yet. Say hello! | තවම පණිවිඩ නැත. ආයුබෝවන් කියන්න! |
| `chat.sentFile` | Sent a file | ගොනුවක් යැව්වා |
| `chat.sentFiles` | Sent {count} files | ගොනු {count}ක් යැව්වා |
| `chat.you` | You: {text} | ඔබ: {text} |
| `chat.unread` |  unread |  නොකියවූ |
| `chat.notFound` | We couldn't find this chat | අපට මෙම කතාබහ සොයාගත නොහැකි විය |
| `chat.all` | All messages | සියලු පණිවිඩ |
| `chat.notFoundText` | A chat opens once both sides have confirmed a job, and only they can see it. | දෙපාර්ශවයම වැඩයක් තහවුරු කළ පසු කතාබහක් විවෘත වන අතර, එය දැකිය හැක්කේ ඔවුන්ට පමණි. |
| `chat.chatWith` | Chat with {name} | {name} සමඟ කතාබහ |
| `chat.earlier` | Show earlier messages | පෙර පණිවිඩ පෙන්වන්න |
| `chat.empty` | No messages yet. Say hello and agree on the details. | තවම පණිවිඩ නැත. ආයුබෝවන් කියා විස්තර එකඟ කර ගන්න. |
| `chat.closed` | This job was cancelled, so the chat is closed. You can still read it. | මෙම වැඩය අවලංගු කළ නිසා කතාබහ වසා ඇත. ඔබට තවමත් එය කියවිය හැක. |
| `chat.seen` | Seen | දුටුවා |
| `chat.sent` | Sent | යැව්වා |
| `chat.tooMany` | You can send up to {max} files in one message. | ඔබට එක් පණිවිඩයක ගොනු {max}ක් දක්වා යැවිය හැක. |
| `chat.failed` | Your message wasn't sent. Please try again. | ඔබේ පණිවිඩය යැවුණේ නැත. කරුණාකර නැවත උත්සාහ කරන්න. |
| `chat.attach` | Attach photos or PDFs | ඡායාරූප හෝ PDF අමුණන්න |
| `chat.message` | Message | පණිවිඩය |
| `chat.placeholder` | Write a message | පණිවිඩයක් ලියන්න |
| `chat.send` | Send | යවන්න |

## notifications

| Key | English | Sinhala |
| --- | --- | --- |
| `notifications.loggedOutTitle` | Log in to see your notifications | ඔබේ දැනුම්දීම් බැලීමට ඇතුළු වන්න |
| `notifications.loggedOutText` | Updates on your jobs, quotations and messages are here once you log in. | ඔබ ඇතුළු වූ පසු ඔබේ වැඩ, මිල ගණන් සහ පණිවිඩ පිළිබඳ යාවත්කාලීන මෙහි ඇත. |
| `notifications.moreFailed` | We couldn't load more just now. | මේ මොහොතේ තවත් පූරණය කළ නොහැකි විය. |
| `notifications.title` | Notifications | දැනුම්දීම් |
| `notifications.intro` | What happened on your jobs, quotations and messages. | ඔබේ වැඩ, මිල ගණන් සහ පණිවිඩවල සිදු වූ දේ. |
| `notifications.marking` | Marking… | සලකුණු කරමින්… |
| `notifications.markAll` | Mark all as read | සියල්ල කියවූ ලෙස සලකුණු කරන්න |
| `notifications.empty` | Nothing yet. We'll let you know here when something happens on your jobs. | තවම කිසිවක් නැත. ඔබේ වැඩවල යමක් සිදු වූ විට අපි මෙහි ඔබට දන්වන්නෙමු. |
| `notifications.older` | Show older | පැරණි ඒවා පෙන්වන්න |
| `notifications.unread` | Unread | නොකියවූ |
| `notifications.phrases.new_quotation` | New quotation for “{job}” | “{job}” සඳහා නව මිල ගණනක් |
| `notifications.phrases.quotation_withdrawn` | {worker} withdrew their quotation | {worker} මිල ගණන ඉල්ලා අස් කර ගත්තා |
| `notifications.phrases.quotation_not_chosen` | Your quotation for “{job}” wasn't chosen | “{job}” සඳහා ඔබේ මිල ගණන තෝරා නොගත්තා |
| `notifications.phrases.job_went_elsewhere` | “{job}” went to another professional | “{job}” වෙනත් වෘත්තිකයෙකුට ලැබුණා |
| `notifications.phrases.job_was_cancelled` | “{job}” was cancelled | “{job}” අවලංගු කරන ලදී |
| `notifications.phrases.you_were_selected` | You were selected for “{job}” | “{job}” සඳහා ඔබව තෝරා ගත්තා |
| `notifications.phrases.customer_changed_mind` | The customer changed their mind about “{job}” | පාරිභෝගිකයා “{job}” ගැන තම තීරණය වෙනස් කළා |
| `notifications.phrases.customer_confirmed` | The customer confirmed “{job}” | පාරිභෝගිකයා “{job}” තහවුරු කළා |
| `notifications.phrases.worker_confirmed` | {worker} confirmed “{job}” | {worker} “{job}” තහවුරු කළා |
| `notifications.phrases.worker_cant_take` | {worker} can't take “{job}” | {worker}ට “{job}” භාර ගත නොහැක |
| `notifications.phrases.worker_cant_take_now` | {worker} can't take “{job}” now | {worker}ට දැන් “{job}” භාර ගත නොහැක |
| `notifications.phrases.booked_with` | “{job}” is booked with {worker} | “{job}” {worker} සමඟ වෙන් කළා |
| `notifications.phrases.job_is_yours` | “{job}” is yours | “{job}” ඔබටයි |
| `notifications.phrases.new_message` | New message from {name} | {name}ගෙන් නව පණිවිඩයක් |
| `notifications.phrases.visit_set` | {worker} will come on {visit} | {worker} {visit} පැමිණෙනු ඇත |
| `notifications.phrases.visit_changed` | {worker} changed the visit to {visit} | {worker} පැමිණීම වෙනස් කළා: {visit} |
| `notifications.phrases.work_started` | {worker} started work on “{job}” | {worker} “{job}” ආරම්භ කළා |
| `notifications.phrases.changes_started` | {worker} started on the changes to “{job}” | {worker} “{job}” සඳහා ඉල්ලූ වෙනස්කම් ආරම්භ කළා |
| `notifications.phrases.update_posted` | {worker} posted an update | {worker} යාවත්කාලීනයක් පළ කළා |
| `notifications.phrases.work_finished` | {worker} finished “{job}” | {worker} “{job}” නිම කළා |
| `notifications.phrases.work_approved` | {customer} approved your work on “{job}” | {customer} “{job}” සඳහා ඔබ කළ වැඩය අනුමත කළා |
| `notifications.phrases.changes_requested` | {customer} asked for changes to “{job}” | {customer} “{job}” සඳහා වෙනස්කම් ඉල්ලුවා |
| `notifications.phrases.marked_complete` | “{job}” is marked complete | “{job}” නිම කළ ලෙස සලකුණු කළා |
| `notifications.phrases.dispute_opened` | {name} opened a dispute on “{job}” | {name} “{job}” පිළිබඳ පැමිණිල්ලක් ඉදිරිපත් කළා |
| `notifications.phrases.dispute_added` | {name} added to the dispute | {name} පැමිණිල්ලට එක් කළා |
| `notifications.phrases.dispute_statement` | New statement in the dispute on “{job}” | “{job}” පිළිබඳ පැමිණිල්ලට නව ප්‍රකාශයක් |
| `notifications.phrases.dispute_fixit_note` | FixIT added a note to the dispute | FixIT පැමිණිල්ලට සටහනක් එක් කළා |
| `notifications.phrases.dispute_settled` | FixIT settled the dispute on “{job}” | FixIT “{job}” පිළිබඳ පැමිණිල්ල විසඳුවා |
| `notifications.phrases.work_rated` | {customer} rated your work {stars} | {customer} ඔබේ වැඩයට {stars}ක් දුන්නා |
| `notifications.phrases.review_changed` | {customer} updated their review: {stars} | {customer} තම සමාලෝචනය වෙනස් කළා: {stars} |
| `notifications.phrases.review_replied` | {worker} replied to your review | {worker} ඔබේ සමාලෝචනයට පිළිතුරු දුන්නා |
| `notifications.phrases.review_hidden` | FixIT hid your review of “{job}” | “{job}” පිළිබඳ ඔබේ සමාලෝචනය FixIT සඟවා ඇත |
| `notifications.phrases.review_shown` | Your review of “{job}” shows again | “{job}” පිළිබඳ ඔබේ සමාලෝචනය නැවත පෙන්වයි |
| `notifications.phrases.reply_hidden` | FixIT hid your reply to a review | සමාලෝචනයකට ඔබ දුන් පිළිතුර FixIT සඟවා ඇත |
| `notifications.phrases.reply_shown` | Your reply to a review shows again | සමාලෝචනයකට ඔබ දුන් පිළිතුර නැවත පෙන්වයි |
| `notifications.phrases.fixit_cancelled` | FixIT cancelled “{job}” | FixIT “{job}” අවලංගු කළා |
| `notifications.phrases.account_on_hold` | {name}'s FixIT account is on hold | {name}ගේ FixIT ගිණුම අත්හිටුවා ඇත |
| `notifications.phrases.account_active` | {name}'s FixIT account is active again | {name}ගේ FixIT ගිණුම නැවත සක්‍රීයයි |
| `notifications.phrases.your_account_active` | Your account is active again | ඔබේ ගිණුම නැවත සක්‍රීයයි |
| `notifications.phrases.coordinator_requested` | A customer asked for a coordinator | පාරිභෝගිකයෙක් සම්බන්ධීකාරකයෙකු ඉල්ලුවා |
| `notifications.phrases.coordinator_needed` | A job needs a new coordinator | වැඩයකට නව සම්බන්ධීකාරකයෙකු අවශ්‍යයි |
| `notifications.phrases.coordinator_not_needed` | The customer no longer needs a coordinator | පාරිභෝගිකයාට තවදුරටත් සම්බන්ධීකාරකයෙකු අවශ්‍ය නැත |
| `notifications.phrases.coordinator_started` | A FixIT coordinator is following “{job}” | FixIT සම්බන්ධීකාරකයෙක් “{job}” සම්බන්ධීකරණය කරයි |
| `notifications.phrases.coordinator_note` | A note from the coordinator of “{job}” | “{job}” හි සම්බන්ධීකාරකගෙන් සටහනක් |
| `notifications.phrases.you_coordinate` | You were given a job to coordinate | ඔබට සම්බන්ධීකරණය කිරීමට වැඩයක් ලැබුණා |
| `notifications.phrases.coordination_declined` | FixIT can't coordinate “{job}” | FixIT වෙත “{job}” සම්බන්ධීකරණය කළ නොහැක |
| `notifications.phrases.coordination_ended` | Coordination of “{job}” has ended | “{job}” සම්බන්ධීකරණය අවසන් |
| `notifications.phrases.job_booked` | The job is booked | වැඩය වෙන් කළා |
| `notifications.phrases.job_visit_set` | The visit is set | පැමිණීම සැකසුවා |
| `notifications.phrases.job_visit_changed` | The visit was changed | පැමිණීම වෙනස් කළා |
| `notifications.phrases.job_started` | The work started | වැඩය ආරම්භ කළා |
| `notifications.phrases.job_update_posted` | The worker posted an update | වෘත්තිකයා යාවත්කාලීනයක් පළ කළා |
| `notifications.phrases.job_submitted` | The worker submitted the finished work | වෘත්තිකයා නිම කළ වැඩය ඉදිරිපත් කළා |
| `notifications.phrases.job_changes_requested` | The customer asked for changes | පාරිභෝගිකයා වෙනස්කම් ඉල්ලුවා |
| `notifications.phrases.job_complete` | The job is complete | වැඩය නිම කර ඇත |
| `notifications.phrases.job_cancelled` | The job was cancelled | වැඩය අවලංගු කරන ලදී |
| `notifications.phrases.the_job` | “{job}” | “{job}” |
| `notifications.phrases.for_job` | For “{job}”. | “{job}” සඳහා. |
| `notifications.phrases.on_job` | On “{job}”. | “{job}” පිළිබඳව. |
| `notifications.phrases.note` | {note} | {note} |
| `notifications.phrases.quote` | “{note}” | “{note}” |
| `notifications.phrases.they_said` | They said: “{note}”. | ඔවුන් කීවේ: “{note}”. |
| `notifications.phrases.message_text` | {note} · {job} | {note} · {job} |
| `notifications.phrases.message_files` | {files} · {job} | {files} · {job} |
| `notifications.phrases.worker_quoted` | {worker} quoted {price}. | {worker} {price}ක මිල ගණනක් එව්වා. |
| `notifications.phrases.not_chosen_thanks` | The customer decided not to go ahead with it. Thanks for quoting. | පාරිභෝගිකයා එය සමඟ ඉදිරියට නොයාමට තීරණය කළා. මිල ගණන එව්වාට ස්තූතියි. |
| `notifications.phrases.someone_else_thanks` | Thanks for quoting. The customer chose someone else this time. | මිල ගණන එව්වාට ස්තූතියි. මෙවර පාරිභෝගිකයා වෙනත් අයෙකු තෝරා ගත්තා. |
| `notifications.phrases.closed_by_customer` | The customer cancelled the job, so your quotation is closed. | පාරිභෝගිකයා වැඩය අවලංගු කළ නිසා ඔබේ මිල ගණන වසා ඇත. |
| `notifications.phrases.closed_by_fixit` | FixIT cancelled the job, so your quotation is closed. | FixIT වැඩය අවලංගු කළ නිසා ඔබේ මිල ගණන වසා ඇත. |
| `notifications.phrases.confirm_or_decline` | The customer chose your quotation of {price}. Confirm the job to take it on, or turn it down. | පාරිභෝගිකයා ඔබේ {price}ක මිල ගණන තෝරා ගත්තා. වැඩය භාර ගැනීමට තහවුරු කරන්න, නැතහොත් එය ප්‍රතික්ෂේප කරන්න. |
| `notifications.phrases.back_in_running` | Your quotation is back in the running, and you can change it again. | පාරිභෝගිකයාට ඔබේ මිල ගණන නැවත තෝරා ගත හැකි අතර, ඔබට එය නැවත වෙනස් කළ හැක. |
| `notifications.phrases.worker_confirms_next` | Confirm too, and the job is yours. You'll get the address and phone number then. | ඔබත් තහවුරු කළ විට වැඩය ඔබටයි. එවිට ඔබට ලිපිනය සහ දුරකථන අංකය ලැබේ. |
| `notifications.phrases.customer_confirms_next` | Confirm too, with the job's address, and the job is booked. | වැඩයේ ලිපිනය සමඟ ඔබත් තහවුරු කළ විට වැඩය වෙන් වේ. |
| `notifications.phrases.choose_another` | You can choose another quotation. | ඔබට වෙනත් මිල ගණනක් තෝරා ගත හැක. |
| `notifications.phrases.open_again` | Your job is open for quotations again. | ඔබේ වැඩය නැවත මිල ගණන් සඳහා විවෘතයි. |
| `notifications.phrases.booked_customer` | You've both confirmed. You can now see each other's phone numbers and chat. | ඔබ දෙදෙනාම තහවුරු කළා. දැන් ඔබට එකිනෙකාගේ දුරකථන අංක බලා කතාබහ කළ හැක. |
| `notifications.phrases.booked_worker` | You and {customer} have both confirmed. The address and phone number are on the job, and you can chat now. | ඔබ සහ {customer} දෙදෙනාම තහවුරු කළා. ලිපිනය සහ දුරකථන අංකය වැඩයේ ඇති අතර, දැන් ඔබට කතාබහ කළ හැක. |
| `notifications.phrases.follow_progress` | You'll see their updates on the job's progress page. | වැඩයේ ප්‍රගති පිටුවේ ඔබට ඔවුන්ගේ යාවත්කාලීන දැකිය හැක. |
| `notifications.phrases.check_work` | Check the work, then approve it or ask for changes. | වැඩය පරීක්ෂා කර එය අනුමත කරන්න, නැතහොත් වෙනස්කම් ඉල්ලන්න. |
| `notifications.phrases.can_rate` | The job is complete. They can now rate your work. | වැඩය නිම කර ඇත. ඔවුන්ට දැන් ඔබේ වැඩය ශ්‍රේණිගත කළ හැක. |
| `notifications.phrases.marked_can_rate` | {customer} marked the job complete and can now rate your work. | {customer} වැඩය නිම කළ ලෙස සලකුණු කළා. ඔවුන්ට දැන් ඔබේ වැඩය ශ්‍රේණිගත කළ හැක. |
| `notifications.phrases.new_evidence` | With new evidence. | නව සාක්ෂි සමඟ. |
| `notifications.phrases.result_complete` | The job is complete. | වැඩය නිම කර ඇත. |
| `notifications.phrases.result_revise` | The job goes back to {worker} for more work. | තවදුරටත් වැඩ කිරීම සඳහා වැඩය නැවත {worker} වෙත යයි. |
| `notifications.phrases.result_cancel` | The job is cancelled. | වැඩය අවලංගු කර ඇත. |
| `notifications.phrases.stays_booked` | The job stays booked for now. FixIT will look at it and tell you what happens next. | දැනට වැඩය වෙන් කර පවතී. FixIT එය සොයා බලා ඊළඟට සිදු වන දේ ඔබට දන්වනු ඇත. |
| `notifications.phrases.carry_on` | You can carry on with the job. | ඔබට වැඩය දිගටම කරගෙන යා හැක. |
| `notifications.phrases.use_as_before` | You can use FixIT as before. | ඔබට පෙර පරිදි FixIT භාවිතා කළ හැක. |
| `notifications.phrases.coordinator_helps` | They'll keep an eye on the job and post notes for you. | ඔවුන් වැඩය දෙස අවධානයෙන් සිටින අතර ඔබ වෙනුවෙන් සටහන් පළ කරයි. |
| `notifications.phrases.no_coordinator` | “{job}” has no coordinator any more. | “{job}” සඳහා තවදුරටත් සම්බන්ධීකාරකයෙකු නැත. |
| `notifications.phrases.new_job` | New job for you: “{job}” | ඔබට ගැළපෙන නව වැඩක්: “{job}” |
| `notifications.phrases.job_matches_you` | It matches your kind of work and the places you work in. Send a quotation while it's open. | එය ඔබේ වැඩ වර්ගයට සහ ඔබ වැඩ කරන ප්‍රදේශවලට ගැළපේ. එය විවෘතව තිබියදී මිල ගණනක් යවන්න. |

## admin

| Key | English | Sinhala |
| --- | --- | --- |
| `admin.myProfile` | My profile | මගේ පැතිකඩ |
| `admin.teamOnly` | This page is for the FixIT team only. | මෙම පිටුව FixIT කණ්ඩායමට පමණි. |
| `admin.disputes.open` | Open | විවෘත |
| `admin.disputes.settled` | Settled | විසඳූ |
| `admin.disputes.title` | Disputes | පැමිණිලි |
| `admin.disputes.intro` | Longest waiting first. Open one to read both sides and decide. | වැඩිම කාලයක් බලා සිටින ඒවා මුලින්. දෙපාර්ශවයම කියවා තීරණය කිරීමට එකක් විවෘත කරන්න. |
| `admin.disputes.showLegend` | Show disputes that are | පෙන්විය යුතු පැමිණිලි |
| `admin.disputes.noneOpen` | No open disputes | විවෘත පැමිණිලි නැත |
| `admin.disputes.nothing` | Nothing here | මෙහි කිසිවක් නැත |
| `admin.disputes.row` | {customer} and {worker} · opened by {name} on {date} | {customer} සහ {worker} · {date} {name} විසින් ඉදිරිපත් කළා |
| `admin.queue.title` | Worker verification | වෘත්තිකයින් තහවුරු කිරීම |
| `admin.queue.intro` | Longest waiting first. Open a worker to check their documents. | වැඩිම කාලයක් බලා සිටින අය මුලින්. ලේඛන පරීක්ෂා කිරීමට වෘත්තිකයෙකු විවෘත කරන්න. |
| `admin.queue.showLegend` | Show workers who are | පෙන්විය යුතු වෘත්තිකයින් |
| `admin.queue.nobody` | Nobody here | මෙහි කිසිවෙකු නැත |
| `admin.queue.company` | Company | සමාගම |
| `admin.queue.person` | Person | පුද්ගලයා |
| `admin.queue.documents.one` | {count} document | ලේඛන {count} |
| `admin.queue.documents.other` | {count} documents | ලේඛන {count} |
| `admin.queue.since` | since {date} | {date} සිට |
| `admin.worker.noSuch` | There is no such worker. | එවැනි වෘත්තිකයෙකු නැත. |
| `admin.worker.back` | Back to the queue | පෝලිම වෙත ආපසු |
| `admin.worker.signedUp` | Signed up {date} | {date} ලියාපදිංචි වුණා |
| `admin.worker.incomplete` |  · work profile not completed yet |  · වැඩ පැතිකඩ තවම සම්පූර්ණ කර නැත |
| `admin.worker.suspended` |  · account suspended |  · ගිණුම අත්හිටුවා ඇත |
| `admin.worker.identity` | Identity | අනන්‍යතාවය |
| `admin.worker.companyName` | Company name | සමාගමේ නම |
| `admin.worker.brNumber` | BR number | BR අංකය |
| `admin.worker.name` | Name | නම |
| `admin.worker.nicNumber` | NIC number | NIC අංකය |
| `admin.worker.worksAs` | Works as | සේවා ස්වභාවය |
| `admin.worker.employer` | Employer | සේවා යෝජකයා |
| `admin.worker.designation` | Designation | තනතුර |
| `admin.worker.documents` | Documents | ලේඛන |
| `admin.worker.workArea` | Work and area | වැඩ සහ ප්‍රදේශය |
| `admin.worker.permanentAddress` | Permanent address | ස්ථිර ලිපිනය |
| `admin.worker.currentAddress` | Current address | වත්මන් ලිපිනය |
| `admin.worker.work` | Work | වැඩ |
| `admin.worker.otherWork` | Other work | වෙනත් වැඩ |
| `admin.worker.experience` | Experience | අත්දැකීම් |
| `admin.worker.districts` | Districts | දිස්ත්‍රික්ක |
| `admin.worker.history` | History | ඉතිහාසය |
| `admin.worker.noDecisions` | No decisions yet. | තවම තීරණ නැත. |
| `admin.worker.openFailed` | We couldn't open this document. | මෙම ලේඛනය විවෘත කළ නොහැකි විය. |
| `admin.worker.noDocuments` | No documents. | ලේඛන නැත. |
| `admin.worker.opening` | Opening… | විවෘත කරමින්… |
| `admin.worker.view` | View | බලන්න |
| `admin.worker.download` | Download {name} | {name} බාගන්න |
| `admin.worker.close` | Close | වසන්න |
| `admin.worker.decision` | Decision | තීරණය |
| `admin.worker.noDocsYet` | This worker hasn't sent identity documents yet. | මෙම වෘත්තිකයා තවම අනන්‍යතා ලේඛන යවා නැත. |
| `admin.worker.options.verified` | Verify | තහවුරු කරන්න |
| `admin.worker.options.needs_more_info` | Ask for more | තවත් ඉල්ලන්න |
| `admin.worker.options.rejected` | Reject | ප්‍රතික්ෂේප කරන්න |
| `admin.worker.chooseDecision` | Choose a decision. | තීරණයක් තෝරන්න. |
| `admin.worker.tellWhy` | Tell the worker why, or what you need from them. | හේතුව, නැතහොත් ඔබට ඔවුන්ගෙන් අවශ්‍ය දේ වෘත්තිකයාට කියන්න. |
| `admin.worker.saveFailed` | We couldn't save the decision. Please try again. | තීරණය සුරැකිය නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `admin.worker.what` | What do you decide? | ඔබේ තීරණය කුමක්ද? |
| `admin.worker.message` | Message to the worker | වෘත්තිකයාට පණිවිඩයක් |
| `admin.worker.messageHint` | They see this on their profile. Required when rejecting or asking for more. | ඔවුන් මෙය තම පැතිකඩේ දකී. ප්‍රතික්ෂේප කරන විට හෝ තවත් ඉල්ලන විට අවශ්‍යයි. |
| `admin.worker.save` | Save decision | තීරණය සුරකින්න |
| `admin.nav.label` | Admin pages | පරිපාලන පිටු |
| `admin.nav.dashboard` | Dashboard | උපකරණ පුවරුව |
| `admin.nav.users` | Users | පරිශීලකයින් |
| `admin.nav.verifications` | Verification | තහවුරු කිරීම් |
| `admin.nav.jobs` | Jobs | වැඩ |
| `admin.nav.disputes` | Disputes | පැමිණිලි |
| `admin.nav.coordination` | Coordination | සම්බන්ධීකරණය |
| `admin.nav.reviews` | Reviews | සමාලෝචන |
| `admin.nav.categories` | Categories | සේවා වර්ග |
| `admin.nav.reports` | Reports | වාර්තා |
| `admin.nav.audit` | Audit log | විගණන සටහන |
| `admin.nav.settings` | Settings | සැකසුම් |
| `admin.shared.nothing` | Nothing here | මෙහි කිසිවක් නැත |
| `admin.shared.noMatch` | Nothing matches. Try other words or filters. | ගැළපෙන කිසිවක් නැත. වෙනත් වචන හෝ පෙරහන් උත්සාහ කරන්න. |
| `admin.shared.show` | Show | පෙන්වන්න |
| `admin.shared.minChars` | Write at least {min} characters. | අවම වශයෙන් අකුරු {min}ක් ලියන්න. |
| `admin.shared.failed` | That didn't work. Please try again. | එය සිදු කළ නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න. |
| `admin.shared.history` | What admins have done | පරිපාලකයින් කළ දේ |
| `admin.shared.noHistory` | Nothing yet. | තවම කිසිවක් නැත. |
| `admin.dashboard.title` | Dashboard | උපකරණ පුවරුව |
| `admin.dashboard.intro` | What is waiting for you, and how FixIT is doing. | ඔබ එනතුරු බලා සිටින දේ සහ FixIT ක්‍රියා කරන ආකාරය. |
| `admin.dashboard.waiting` | Waiting for you | ඔබ එනතුරු |
| `admin.dashboard.verifications` | Workers to verify | තහවුරු කළ යුතු වෘත්තිකයින් |
| `admin.dashboard.disputes` | Open disputes | විවෘත පැමිණිලි |
| `admin.dashboard.coordination` | Coordination requests | සම්බන්ධීකරණ ඉල්ලීම් |
| `admin.dashboard.suspendedWithJobs` | Suspended, with booked jobs | වෙන් කළ වැඩ ඇති අත්හිටුවූ ගිණුම් |
| `admin.dashboard.now` | Right now | දැනට |
| `admin.dashboard.customers` | Customers | පාරිභෝගිකයින් |
| `admin.dashboard.workers` | Professionals | වෘත්තිකයින් |
| `admin.dashboard.verifiedOf` | {count} verified | {count}ක් තහවුරු කළා |
| `admin.dashboard.suspended` | Suspended accounts | අත්හිටුවූ ගිණුම් |
| `admin.dashboard.openJobs` | Open jobs | විවෘත වැඩ |
| `admin.dashboard.bookedJobs` | Booked jobs | වෙන් කළ වැඩ |
| `admin.dashboard.completedJobs` | Completed jobs | නිම කළ වැඩ |
| `admin.dashboard.chartTitle` | Jobs in the last 30 days | පසුගිය දින 30 තුළ වැඩ |
| `admin.dashboard.statusTitle` | Jobs by status | තත්ත්වය අනුව වැඩ |
| `admin.dashboard.noJobs` | No jobs yet. | තවම වැඩ නැත. |
| `admin.dashboard.latest` | Latest admin actions | පරිපාලකයින් අවසන් වරට කළ දේ |
| `admin.dashboard.seeAll` | See the audit log | විගණන සටහන බලන්න |
| `admin.chart.posted` | Posted | පළ කළ |
| `admin.chart.completed` | Completed | නිම කළ |
| `admin.chart.asTable` | Show the numbers | අංක පෙන්වන්න |
| `admin.chart.date` | Date | දිනය |
| `admin.chart.month` | Month | මාසය |
| `admin.chart.aria` | Jobs posted and completed. Use the left and right arrow keys to read each bar. | පළ කළ සහ නිම කළ වැඩ. එක් එක් තීරුව කියවීමට වම් සහ දකුණු ඊතල යතුරු භාවිතා කරන්න. |
| `admin.chart.none` | No jobs were posted or completed in this time. | මෙම කාලය තුළ වැඩ පළ කර හෝ නිම කර නැත. |
| `admin.users.title` | Users | පරිශීලකයින් |
| `admin.users.intro` | Find an account, see what it has done, and suspend it if you need to. | ගිණුමක් සොයා, එයින් කළ දේ බලා, අවශ්‍ය නම් අත්හිටුවන්න. |
| `admin.users.everyone` | Everyone | සියල්ලෝම |
| `admin.users.customer` | Customers | පාරිභෝගිකයින් |
| `admin.users.provider` | Professionals | වෘත්තිකයින් |
| `admin.users.admin` | FixIT team | FixIT කණ්ඩායම |
| `admin.users.suspendedOnly` | Suspended only | අත්හිටුවූ අය පමණි |
| `admin.users.searchLabel` | Name, email, phone or #number | නම, ඊමේල්, දුරකථන හෝ #අංකය |
| `admin.users.joined` | joined {date} | {date} එක් වුණා |
| `admin.users.suspended` | Suspended | අත්හිටුවා ඇත |
| `admin.user.back` | Back to users | පරිශීලකයින් වෙත ආපසු |
| `admin.user.noSuch` | There is no such account. | එවැනි ගිණුමක් නැත. |
| `admin.user.details` | Account | ගිණුම |
| `admin.user.number` | Account number | ගිණුම් අංකය |
| `admin.user.kind` | Kind of account | ගිණුම් වර්ගය |
| `admin.user.company` | company | සමාගම |
| `admin.user.person` | person | පුද්ගලයා |
| `admin.user.joined` | Joined | එක් වූ දිනය |
| `admin.user.district` | District | දිස්ත්‍රික්කය |
| `admin.user.rating` | Rating | ශ්‍රේණිය |
| `admin.user.ratingOf` | {average} out of 5 ({count}) | 5න් {average} ({count}) |
| `admin.user.noRating` | No reviews yet | තවම සමාලෝචන නැත |
| `admin.user.openVerification` | Documents and verification | ලේඛන සහ තහවුරු කිරීම |
| `admin.user.publicProfile` | Public profile | පොදු පැතිකඩ |
| `admin.user.activity` | On FixIT | FixIT තුළ |
| `admin.user.posted` | Jobs posted | පළ කළ වැඩ |
| `admin.user.quoted` | Quotations sent | යැවූ මිල ගණන් |
| `admin.user.booked` | Jobs booked | වෙන් කළ වැඩ |
| `admin.user.completed` | Completed | නිම කළ |
| `admin.user.cancelled` | Cancelled | අවලංගු කළ |
| `admin.user.disputes` | Disputes | පැමිණිලි |
| `admin.user.bookedJobs` | Booked jobs that are not over | අවසන් නොවූ වෙන් කළ වැඩ |
| `admin.user.with` | with {name} | {name} සමඟ |
| `admin.user.decideEach` | This account is suspended. Decide on each of these jobs: open it to cancel it, or leave it if the two sides can finish. | මෙම ගිණුම අත්හිටුවා ඇත. මෙම එක් එක් වැඩය ගැන තීරණය කරන්න: අවලංගු කිරීමට එය විවෘත කරන්න, නැතහොත් දෙපාර්ශවයට එය නිම කළ හැකි නම් එලෙසම තබන්න. |
| `admin.user.suspendTitle` | Suspend this account | මෙම ගිණුම අත්හිටුවන්න |
| `admin.user.suspendCustomer` | They're logged out at once and can't log in. Their open jobs are hidden until you reactivate them. Booked jobs stay, and the professionals on them are told. | ඔවුන් වහාම ඉවත් කෙරෙන අතර නැවත ඇතුළු විය නොහැක. ඔබ නැවත සක්‍රිය කරන තුරු ඔවුන්ගේ විවෘත වැඩ සැඟවේ. වෙන් කළ වැඩ එලෙසම පවතින අතර, ඒවායේ වෘත්තිකයින්ට දන්වනු ලැබේ. |
| `admin.user.suspendWorker` | They're logged out at once and can't log in. Their profile and quotations are hidden until you reactivate them. Booked jobs stay, and the customers are told. | ඔවුන් වහාම ඉවත් කෙරෙන අතර නැවත ඇතුළු විය නොහැක. ඔබ නැවත සක්‍රිය කරන තුරු ඔවුන්ගේ පැතිකඩ සහ මිල ගණන් සැඟවේ. වෙන් කළ වැඩ එලෙසම පවතින අතර, පාරිභෝගිකයින්ට දන්වනු ලැබේ. |
| `admin.user.suspendAdmin` | They're logged out at once and can't log in. Jobs they coordinate go back to the other admins. | ඔවුන් වහාම ඉවත් කෙරෙන අතර නැවත ඇතුළු විය නොහැක. ඔවුන් සම්බන්ධීකරණය කරන වැඩ අනෙක් පරිපාලකයින් වෙත ආපසු යයි. |
| `admin.user.suspendReason` | Why are you suspending it? | ඔබ එය අත්හිටුවන්නේ ඇයි? |
| `admin.user.suspendReasonHint` | Only admins see this. | මෙය පෙනෙන්නේ පරිපාලකයින්ට පමණි. |
| `admin.user.suspend` | Suspend | අත්හිටුවන්න |
| `admin.user.suspendedTitle` | Suspended on {date} | {date} අත්හිටුවන ලදී |
| `admin.user.reactivateText` | They can log in again, and what was hidden shows again. | ඔවුන්ට නැවත ඇතුළු විය හැකි අතර, සැඟවූ දේ නැවත පෙන්වයි. |
| `admin.user.reactivate` | Reactivate | නැවත සක්‍රිය කරන්න |
| `admin.user.yours` | This is your own account, so you can't suspend it. | මෙය ඔබේම ගිණුම බැවින් ඔබට එය අත්හිටුවිය නොහැක. |
| `admin.jobs.title` | Jobs | වැඩ |
| `admin.jobs.intro` | Every job on FixIT, newest first. | FixIT හි සෑම වැඩක්ම, අලුත්ම ඒවා මුලින්. |
| `admin.jobs.all` | All | සියල්ල |
| `admin.jobs.booked` | Booked | වෙන් කළ |
| `admin.jobs.finished` | Finished | අවසන් |
| `admin.jobs.statusLabel` | Status | තත්ත්වය |
| `admin.jobs.categoryLabel` | Type of work | වැඩ වර්ගය |
| `admin.jobs.anyCategory` | Any type of work | ඕනෑම වැඩ වර්ගයක් |
| `admin.jobs.searchLabel` | Title, customer or #number | මාතෘකාව, පාරිභෝගිකයා හෝ #අංකය |
| `admin.jobs.row` | {customer} · {district} · {date} | {customer} · {district} · {date} |
| `admin.jobs.rowWorker` | {customer} and {worker} · {district} · {date} | {customer} සහ {worker} · {district} · {date} |
| `admin.jobs.unbooked` | Not booked yet | තවම වෙන් කර නැති |
| `admin.job.back` | Back to jobs | වැඩ වෙත ආපසු |
| `admin.job.noSuch` | There is no such job. | එවැනි වැඩක් නැත. |
| `admin.job.number` | Job #{id} · posted {date} | වැඩ අංක #{id} · {date} පළ කළා |
| `admin.job.people` | Who is on it | එහි සිටින අය |
| `admin.job.customer` | Customer | පාරිභෝගිකයා |
| `admin.job.worker` | Professional | වෘත්තිකයා |
| `admin.job.noWorker` | Nobody is booked yet. | තවම කිසිවෙකු වෙන් කර නැත. |
| `admin.job.money` | Price | මිල |
| `admin.job.budget` | Budget | අයවැය |
| `admin.job.price` | Agreed price | එකඟ වූ මිල |
| `admin.job.notAgreed` | Not agreed yet | තවම එකඟ වී නැත |
| `admin.job.type` | Type of work | වැඩ වර්ගය |
| `admin.job.place` | Place | ස්ථානය |
| `admin.job.workers` | Workers needed | අවශ්‍ය සේවකයින් |
| `admin.job.look` | Look at the job | වැඩය බලන්න |
| `admin.job.posting` | The job as posted | පළ කළ වැඩය |
| `admin.job.quotations` | Quotations ({count}) | මිල ගණන් ({count}) |
| `admin.job.progress` | Progress and disputes | ප්‍රගතිය සහ පැමිණිලි |
| `admin.job.review` | Review | සමාලෝචනය |
| `admin.job.cancelTitle` | Cancel this job | මෙම වැඩය අවලංගු කරන්න |
| `admin.job.cancelText` | Both sides are told, with your reason. This can't be undone. | ඔබේ හේතුව සමඟ දෙපාර්ශවයටම දන්වනු ලැබේ. මෙය ආපසු හැරවිය නොහැක. |
| `admin.job.cancelReason` | Why are you cancelling it? | ඔබ එය අවලංගු කරන්නේ ඇයි? |
| `admin.job.cancelReasonHint` | The customer and the professional see this. | පාරිභෝගිකයාට සහ වෘත්තිකයාට මෙය පෙනේ. |
| `admin.job.cancel` | Cancel the job | වැඩය අවලංගු කරන්න |
| `admin.job.disputed` | There is an open dispute on this job. Settle it instead: you can cancel the job there. | මෙම වැඩයේ විවෘත පැමිණිල්ලක් ඇත. ඒ වෙනුවට එය විසඳන්න: ඔබට එහිදී වැඩය අවලංගු කළ හැක. |
| `admin.job.openDispute` | Open the dispute | පැමිණිල්ල විවෘත කරන්න |
| `admin.job.customerCancelledOn` | The customer cancelled this job on {date}. | පාරිභෝගිකයා {date} දින මෙම වැඩය අවලංගු කළා. |
| `admin.reviews.title` | Reviews | සමාලෝචන |
| `admin.reviews.intro` | Hide a review or a reply that is abusive or shows private details. Hidden reviews don't count in the rating. | අපහාසාත්මක හෝ පෞද්ගලික විස්තර පෙන්වන සමාලෝචනයක් හෝ පිළිතුරක් සඟවන්න. සැඟවූ සමාලෝචන ශ්‍රේණියට ගණන් නොගැනේ. |
| `admin.reviews.all` | All | සියල්ල |
| `admin.reviews.low` | 1 or 2 stars | තරු 1 හෝ 2 |
| `admin.reviews.hidden` | Hidden | සැඟවූ |
| `admin.reviews.searchLabel` | Words in it, a name or #job | එහි වචන, නමක් හෝ #වැඩ අංකය |
| `admin.reviews.about` | {customer} about {worker} | {worker} ගැන {customer} |
| `admin.reviews.noComment` | Stars only, no words. | තරු පමණි, වචන නැත. |
| `admin.reviews.reply` | {name}'s reply | {name}ගේ පිළිතුර |
| `admin.reviews.hiddenOn` | Hidden on {date}: {reason} | {date} සැඟවූවා: {reason} |
| `admin.reviews.hideReview` | Hide the review | සමාලෝචනය සඟවන්න |
| `admin.reviews.hideReply` | Hide the reply | පිළිතුර සඟවන්න |
| `admin.reviews.showReview` | Show the review again | සමාලෝචනය නැවත පෙන්වන්න |
| `admin.reviews.showReply` | Show the reply again | පිළිතුර නැවත පෙන්වන්න |
| `admin.reviews.reason` | Why are you hiding it? | ඔබ එය සඟවන්නේ ඇයි? |
| `admin.reviews.reasonHint` | Whoever wrote it sees this. | එය ලියූ කෙනාට මෙය පෙනේ. |
| `admin.reviews.hide` | Hide | සඟවන්න |
| `admin.categories.title` | Categories | සේවා වර්ග |
| `admin.categories.intro` | Turn off a type of work you don't offer now. Nobody can choose it for new jobs or sign-ups. Jobs and professionals that have it keep it. | දැනට සපයන්නේ නැති වැඩ වර්ගයක් අක්‍රිය කරන්න. නව වැඩ හෝ ලියාපදිංචි වීම් සඳහා කිසිවෙකුට එය තෝරාගත නොහැක. දැනටමත් එය ඇති වැඩ සහ වෘත්තිකයින්ට එය එලෙසම පවතී. |
| `admin.categories.jobs.one` | {count} job going on | සිදු වන වැඩ {count} |
| `admin.categories.jobs.other` | {count} jobs going on | සිදු වන වැඩ {count} |
| `admin.categories.workers.one` | {count} professional | වෘත්තිකයින් {count} |
| `admin.categories.workers.other` | {count} professionals | වෘත්තිකයින් {count} |
| `admin.categories.on` | On | සක්‍රියයි |
| `admin.categories.off` | Off | අක්‍රියයි |
| `admin.categories.turnOn` | Turn on | සක්‍රිය කරන්න |
| `admin.categories.turnOff` | Turn off | අක්‍රිය කරන්න |
| `admin.categories.turnOnName` | Turn on {name} | {name} සක්‍රිය කරන්න |
| `admin.categories.turnOffName` | Turn off {name} | {name} අක්‍රිය කරන්න |
| `admin.coordination.title` | Coordination | සම්බන්ධීකරණය |
| `admin.coordination.intro` | Customers with large jobs can ask FixIT to follow the job. Take a request, or give it to another admin. | විශාල වැඩ ඇති පාරිභෝගිකයින්ට වැඩය සම්බන්ධීකරණය කරන ලෙස FixIT වෙතින් ඉල්ලිය හැක. ඉල්ලීමක් භාර ගන්න, නැතහොත් වෙනත් පරිපාලකයෙකුට දෙන්න. |
| `admin.coordination.new` | New | අලුත් |
| `admin.coordination.active` | Active | සක්‍රිය |
| `admin.coordination.mine` | Mine | මගේ |
| `admin.coordination.closed` | Closed | අවසන් |
| `admin.coordination.row` | {customer} · asked {date} | {customer} · {date} ඉල්ලුවා |
| `admin.coordination.workers.one` | {count} worker | සේවකයින් {count} |
| `admin.coordination.workers.other` | {count} workers | සේවකයින් {count} |
| `admin.coordination.upTo` | up to {amount} | {amount} දක්වා |
| `admin.coordination.coordinator` | Coordinator: {name} | සම්බන්ධීකාරක: {name} |
| `admin.reports.title` | Reports | වාර්තා |
| `admin.reports.intro` | What happened on FixIT in a period, counted on the day it happened. | කාල සීමාවක් තුළ FixIT හි සිදු වූ දේ, සිදු වූ දිනය අනුව. |
| `admin.reports.period` | Period | කාල සීමාව |
| `admin.reports.days7` | Last 7 days | පසුගිය දින 7 |
| `admin.reports.days30` | Last 30 days | පසුගිය දින 30 |
| `admin.reports.days90` | Last 90 days | පසුගිය දින 90 |
| `admin.reports.year` | This year | මේ වසර |
| `admin.reports.custom` | Other dates | වෙනත් දින |
| `admin.reports.from` | From | සිට |
| `admin.reports.to` | To | දක්වා |
| `admin.reports.apply` | Show | පෙන්වන්න |
| `admin.reports.order` | The last day can't be before the first. | අවසන් දිනය මුල් දිනයට පෙර විය නොහැක. |
| `admin.reports.tooLong` | A report can cover at most a year. | වාර්තාවකට උපරිම වශයෙන් වසරක් ආවරණය කළ හැක. |
| `admin.reports.bothDates` | Choose both dates. | දින දෙකම තෝරන්න. |
| `admin.reports.range` | {from} to {to} | {from} සිට {to} දක්වා |
| `admin.reports.download` | Download the jobs (CSV) | වැඩ බාගන්න (CSV) |
| `admin.reports.downloading` | Preparing… | සූදානම් කරමින්… |
| `admin.reports.downloadHint` | Opens in Excel. It has no names, addresses or phone numbers. | Excel හි විවෘත වේ. එහි නම්, ලිපින හෝ දුරකථන අංක නැත. |
| `admin.reports.summary` | Summary | සාරාංශය |
| `admin.reports.newCustomers` | New customers | නව පාරිභෝගිකයින් |
| `admin.reports.newWorkers` | New professionals | නව වෘත්තිකයින් |
| `admin.reports.workersVerified` | Verified | තහවුරු කළ |
| `admin.reports.jobsPosted` | Jobs posted | පළ කළ වැඩ |
| `admin.reports.quotationsSent` | Quotations sent | යැවූ මිල ගණන් |
| `admin.reports.jobsBooked` | Jobs booked | වෙන් කළ වැඩ |
| `admin.reports.jobsCompleted` | Jobs completed | නිම කළ වැඩ |
| `admin.reports.jobsCancelled` | Jobs cancelled | අවලංගු කළ වැඩ |
| `admin.reports.completedValue` | Value of completed jobs | නිම කළ වැඩවල වටිනාකම |
| `admin.reports.disputesOpened` | Disputes opened | ඉදිරිපත් කළ පැමිණිලි |
| `admin.reports.disputesSettled` | Disputes settled | විසඳූ පැමිණිලි |
| `admin.reports.reviews` | Reviews | සමාලෝචන |
| `admin.reports.averageRating` | Average rating | සාමාන්‍ය ශ්‍රේණිය |
| `admin.reports.chart` | Jobs posted and completed | පළ කළ සහ නිම කළ වැඩ |
| `admin.reports.byCategory` | By type of work | වැඩ වර්ගය අනුව |
| `admin.reports.byDistrict` | By district | දිස්ත්‍රික්කය අනුව |
| `admin.reports.category` | Type of work | වැඩ වර්ගය |
| `admin.reports.district` | District | දිස්ත්‍රික්කය |
| `admin.reports.posted` | Posted | පළ කළ |
| `admin.reports.booked` | Booked | වෙන් කළ |
| `admin.reports.completed` | Completed | නිම කළ |
| `admin.reports.cancelled` | Cancelled | අවලංගු කළ |
| `admin.reports.value` | Value | වටිනාකම |
| `admin.reports.nothing` | Nothing happened in this period. | මෙම කාල සීමාව තුළ කිසිවක් සිදු නොවීය. |
| `admin.audit.title` | Audit log | විගණන සටහන |
| `admin.audit.intro` | Every decision an admin has made. Entries can't be changed or deleted. | පරිපාලකයෙකු ගත් සෑම තීරණයක්ම. සටහන් වෙනස් කිරීමට හෝ මැකීමට නොහැක. |
| `admin.audit.what` | What | කුමක්ද |
| `admin.audit.anything` | Anything | ඕනෑම දෙයක් |
| `admin.audit.who` | Who | කවුද |
| `admin.audit.anyone` | Any admin | ඕනෑම පරිපාලකයෙක් |
| `admin.audit.settings` | the settings | සැකසුම් |
| `admin.audit.names.worker_verified` | Verified a professional | වෘත්තිකයෙකු තහවුරු කළා |
| `admin.audit.names.worker_rejected` | Rejected a professional | වෘත්තිකයෙකු ප්‍රතික්ෂේප කළා |
| `admin.audit.names.worker_info_requested` | Asked a professional for more | වෘත්තිකයෙකුගෙන් තවත් ඉල්ලුවා |
| `admin.audit.names.user_suspended` | Suspended an account | ගිණුමක් අත්හිටෙව්වා |
| `admin.audit.names.user_reactivated` | Reactivated an account | ගිණුමක් නැවත සක්‍රිය කළා |
| `admin.audit.names.job_cancelled` | Cancelled a job | වැඩක් අවලංගු කළා |
| `admin.audit.names.dispute_decided` | Settled a dispute | පැමිණිල්ලක් විසඳුවා |
| `admin.audit.names.review_hidden` | Hid a review | සමාලෝචනයක් සැඟවූවා |
| `admin.audit.names.review_restored` | Showed a review again | සමාලෝචනයක් නැවත පෙන්නුවා |
| `admin.audit.names.reply_hidden` | Hid a reply | පිළිතුරක් සැඟවූවා |
| `admin.audit.names.reply_restored` | Showed a reply again | පිළිතුරක් නැවත පෙන්නුවා |
| `admin.audit.names.category_disabled` | Turned off a category | සේවා වර්ගයක් අක්‍රිය කළා |
| `admin.audit.names.category_enabled` | Turned on a category | සේවා වර්ගයක් සක්‍රිය කළා |
| `admin.audit.names.settings_changed` | Changed the settings | සැකසුම් වෙනස් කළා |
| `admin.audit.names.coordination_assigned` | Assigned a coordinator | සම්බන්ධීකාරකයෙකු පත් කළා |
| `admin.audit.names.coordination_closed` | Closed a coordination | සම්බන්ධීකරණයක් අවසන් කළා |
| `admin.audit.did.worker_verified` | Verified {target} | {target} තහවුරු කළා |
| `admin.audit.did.worker_rejected` | Rejected {target} | {target} ප්‍රතික්ෂේප කළා |
| `admin.audit.did.worker_info_requested` | Asked {target} for more | {target}ගෙන් තවත් තොරතුරු ඉල්ලුවා |
| `admin.audit.did.user_suspended` | Suspended {target} | {target} අත්හිටෙව්වා |
| `admin.audit.did.user_reactivated` | Reactivated {target} | {target} නැවත සක්‍රිය කළා |
| `admin.audit.did.job_cancelled` | Cancelled “{target}” | “{target}” අවලංගු කළා |
| `admin.audit.did.dispute_decided` | Settled the dispute on “{target}” | “{target}” හි පැමිණිල්ල විසඳුවා |
| `admin.audit.did.review_hidden` | Hid the review of “{target}” | “{target}” හි සමාලෝචනය සැඟවූවා |
| `admin.audit.did.review_restored` | Showed the review of “{target}” again | “{target}” හි සමාලෝචනය නැවත පෙන්නුවා |
| `admin.audit.did.reply_hidden` | Hid the reply on “{target}” | “{target}” හි පිළිතුර සැඟවූවා |
| `admin.audit.did.reply_restored` | Showed the reply on “{target}” again | “{target}” හි පිළිතුර නැවත පෙන්නුවා |
| `admin.audit.did.category_disabled` | Turned off {target} | {target} අක්‍රිය කළා |
| `admin.audit.did.category_enabled` | Turned on {target} | {target} සක්‍රිය කළා |
| `admin.audit.did.settings_changed` | Changed the settings | සැකසුම් වෙනස් කළා |
| `admin.audit.did.coordination_assigned` | Assigned a coordinator to “{target}” | “{target}” සඳහා සම්බන්ධීකාරකයෙකු පත් කළා |
| `admin.audit.did.coordination_closed` | Closed the coordination of “{target}” | “{target}” හි සම්බන්ධීකරණය අවසන් කළා |
| `admin.settings.title` | Settings | සැකසුම් |
| `admin.settings.intro` | How FixIT works for everyone. | සියල්ලන් සඳහා FixIT ක්‍රියා කරන ආකාරය. |
| `admin.settings.coordination` | Managed coordination | කළමනාකරණය කළ සම්බන්ධීකරණය |
| `admin.settings.amount` | Offer it for jobs above (LKR) | මීට වැඩි වැඩ සඳහා ලබා දෙන්න (රු.) |
| `admin.settings.amountHint` | Customers can ask for a coordinator when the budget or the agreed price is above this, or when the job needs more than one worker. | අයවැය හෝ එකඟ වූ මිල මීට වැඩි වූ විට, නැතහොත් වැඩයට සේවකයින් එක් අයෙකුට වඩා අවශ්‍ය වූ විට පාරිභෝගිකයින්ට සම්බන්ධීකාරකයෙකු ඉල්ලිය හැක. |
| `admin.settings.wrong` | Enter whole rupees, from 0 to 100,000,000. | 0 සිට 100,000,000 දක්වා සම්පූර්ණ රුපියල් ගණනක් ඇතුළත් කරන්න. |
| `admin.settings.saved` | Saved. | සුරැකුවා. |
| `admin.settings.changed` | Last changed on {date} by {who}. | අවසන් වරට වෙනස් කළේ {date}, {who} විසින්. |
| `admin.settings.neverChanged` | Not changed yet. | තවම වෙනස් කර නැත. |

## publicWorker

| Key | English | Sinhala |
| --- | --- | --- |
| `publicWorker.notFound` | We couldn't find this professional | අපට මෙම වෘත්තිකයා සොයාගත නොහැකි විය |
| `publicWorker.notFoundText` | Only verified professionals have a public profile. | පොදු පැතිකඩක් ඇත්තේ තහවුරු කළ වෘත්තිකයින්ට පමණි. |
| `publicWorker.browse` | Browse services | සේවා බලන්න |
| `publicWorker.verified` | Verified professional | තහවුරු කළ වෘත්තිකයා |
| `publicWorker.since` | On FixIT since {date} | {date} සිට FixIT හි |
| `publicWorker.away` | Away until {date}. | {date} දක්වා නොමැත. |
| `publicWorker.about` | About | විස්තර |
| `publicWorker.pastWork` | Past work | පෙර වැඩ |
| `publicWorker.noPhotos` | No photos yet. | තවම ඡායාරූප නැත. |
| `publicWorker.photoAlt` | {title}, photo {n} | {title}, ඡායාරූපය {n} |
| `publicWorker.services` | Services | සේවා |
| `publicWorker.also` | Also: {text} | තවද: {text} |
| `publicWorker.areas` | Areas | ප්‍රදේශ |
| `publicWorker.travel` | Can travel further for bigger jobs | විශාල වැඩ සඳහා තවත් දුර ගමන් කළ හැක |
| `publicWorker.hours` | Working hours | වැඩ කරන වේලාවන් |
| `publicWorker.closed` | Closed | වසා ඇත |
| `publicWorker.timeRange` | {start} – {end} | {start} – {end} |

## pageTitles

| Key | English | Sinhala |
| --- | --- | --- |
| `pageTitles.adminDisputes` | Disputes | පැමිණිලි |
| `pageTitles.adminVerifications` | Worker verification | වෘත්තිකයින් තහවුරු කිරීම |
| `pageTitles.adminWorker` | Review worker | වෘත්තිකයා සමාලෝචනය |
| `pageTitles.findJobs` | Find jobs | වැඩ සොයන්න |
| `pageTitles.confirmation` | Confirm the booking | වෙන් කිරීම තහවුරු කරන්න |
| `pageTitles.editJob` | Edit your job | ඔබේ වැඩය සංස්කරණය කරන්න |
| `pageTitles.job` | Job | වැඩය |
| `pageTitles.progress` | Job progress | වැඩයේ ප්‍රගතිය |
| `pageTitles.compare` | Compare quotations | මිල ගණන් සසඳන්න |
| `pageTitles.quote` | Send a quotation | මිල ගණනක් යවන්න |
| `pageTitles.review` | Review | සමාලෝචනය |
| `pageTitles.messages` | Messages | පණිවිඩ |
| `pageTitles.myJobs` | My jobs | මගේ වැඩ |
| `pageTitles.myQuotations` | My quotations | මගේ මිල ගණන් |
| `pageTitles.notifications` | Notifications | දැනුම්දීම් |
| `pageTitles.postJob` | Post a job | වැඩක් පළ කරන්න |
| `pageTitles.editProfile` | Edit your details | ඔබේ විස්තර සංස්කරණය කරන්න |
| `pageTitles.profile` | My profile | මගේ පැතිකඩ |
| `pageTitles.portfolio` | Your portfolio | ඔබේ කෘති සංග්‍රහය |
| `pageTitles.setup` | Complete your profile | ඔබේ පැතිකඩ සම්පූර්ණ කරන්න |
| `pageTitles.worker` | Professional | වෘත්තිකයා |
| `pageTitles.adminDashboard` | Dashboard | උපකරණ පුවරුව |
| `pageTitles.adminUsers` | Users | පරිශීලකයින් |
| `pageTitles.adminUser` | Account | ගිණුම |
| `pageTitles.adminJobs` | Jobs | වැඩ |
| `pageTitles.adminJob` | Job | වැඩය |
| `pageTitles.adminReviews` | Reviews | සමාලෝචන |
| `pageTitles.adminCategories` | Categories | සේවා වර්ග |
| `pageTitles.adminCoordination` | Coordination | සම්බන්ධීකරණය |
| `pageTitles.adminReports` | Reports | වාර්තා |
| `pageTitles.adminAudit` | Audit log | විගණන සටහන |
| `pageTitles.adminSettings` | Settings | සැකසුම් |

## coordination

| Key | English | Sinhala |
| --- | --- | --- |
| `coordination.title` | FixIT coordination | FixIT සම්බන්ධීකරණය |
| `coordination.offer` | This is a large job. Someone from the FixIT team can follow it with you: they keep an eye on it and post notes that you and the professional both see. You still choose the professional. | මෙය විශාල වැඩකි. FixIT කණ්ඩායමේ කෙනෙකුට ඔබ සමඟ එය සම්බන්ධීකරණය කළ හැක: ඔවුන් වැඩය දෙස අවධානයෙන් සිටින අතර ඔබටත් වෘත්තිකයාටත් පෙනෙන සටහන් පළ කරයි. වෘත්තිකයා තෝරන්නේ ඔබමයි. |
| `coordination.note` | What do you need help with? | ඔබට උදව් අවශ්‍ය කුමකටද? |
| `coordination.notePlaceholder` | Like: three crews have to work one after the other | උදා: කණ්ඩායම් තුනක් එකින් එක වැඩ කළ යුතුයි |
| `coordination.ask` | Ask for a coordinator | සම්බන්ධීකාරකයෙකු ඉල්ලන්න |
| `coordination.askAgain` | Ask again | නැවත ඉල්ලන්න |
| `coordination.formOption` | Ask a FixIT coordinator to follow this job | මෙම වැඩය සම්බන්ධීකරණය කිරීමට FixIT සම්බන්ධීකාරකයෙකු ඉල්ලන්න |
| `coordination.waiting` | You've asked for a coordinator. The FixIT team will answer soon. | ඔබ සම්බන්ධීකාරකයෙකු ඉල්ලා ඇත. FixIT කණ්ඩායම ඉක්මනින් පිළිතුරු දෙනු ඇත. |
| `coordination.activeCustomer` | Someone from the FixIT team is following this job. Their notes are below. | FixIT කණ්ඩායමේ කෙනෙක් මෙම වැඩය සම්බන්ධීකරණය කරයි. ඔවුන්ගේ සටහන් පහතින් ඇත. |
| `coordination.activeWorker` | Someone from the FixIT team is following this job. You and the customer both see their notes. | FixIT කණ්ඩායමේ කෙනෙක් මෙම වැඩය සම්බන්ධීකරණය කරයි. ඔවුන්ගේ සටහන් ඔබටත් පාරිභෝගිකයාටත් පෙනේ. |
| `coordination.declined` | FixIT can't coordinate this job: {reason} | FixIT වෙත මෙම වැඩය සම්බන්ධීකරණය කළ නොහැක: {reason} |
| `coordination.withdrawnCustomer` | You no longer have a coordinator for this job. | ඔබට මෙම වැඩය සඳහා තවදුරටත් සම්බන්ධීකාරකයෙකු නැත. |
| `coordination.withdrawnOther` | The customer no longer wants a coordinator. | පාරිභෝගිකයාට තවදුරටත් සම්බන්ධීකාරකයෙකු අවශ්‍ය නැත. |
| `coordination.ended` | Coordination has ended. | සම්බන්ධීකරණය අවසන්. |
| `coordination.endedWhy` | Coordination has ended: {reason} | සම්බන්ධීකරණය අවසන්: {reason} |
| `coordination.yourNote` | You wrote: {note} | ඔබ ලිව්වා: {note} |
| `coordination.withdraw` | Take the request back | ඉල්ලීම ආපසු ගන්න |
| `coordination.stop` | I don't need a coordinator now | මට දැන් සම්බන්ධීකාරකයෙකු අවශ්‍ය නැත |
| `coordination.notes` | Notes | සටහන් |
| `coordination.noNotes` | No notes yet. | තවම සටහන් නැත. |
| `coordination.admin.none` | The customer has not asked for a coordinator. | පාරිභෝගිකයා සම්බන්ධීකාරකයෙකු ඉල්ලා නැත. |
| `coordination.admin.asked` | The customer asked on {date}. | පාරිභෝගිකයා {date} ඉල්ලුවා. |
| `coordination.admin.theyWrote` | They wrote: {note} | ඔවුන් ලිව්වා: {note} |
| `coordination.admin.mine` | You are the coordinator. | ඔබ සම්බන්ධීකාරකයා වේ. |
| `coordination.admin.by` | {name} is the coordinator. | {name} සම්බන්ධීකාරකයා වේ. |
| `coordination.admin.take` | Take this job | මෙම වැඩය භාර ගන්න |
| `coordination.admin.takeOver` | Take it over | එය භාර ගන්න |
| `coordination.admin.giveTo` | Give it to another admin | වෙනත් පරිපාලකයෙකුට දෙන්න |
| `coordination.admin.give` | Give | දෙන්න |
| `coordination.admin.newNote` | New note | නව සටහනක් |
| `coordination.admin.newNoteHint` | The customer and the booked professional both see it. | පාරිභෝගිකයාට සහ වෙන් කළ වෘත්තිකයාට එය පෙනේ. |
| `coordination.admin.post` | Post the note | සටහන පළ කරන්න |
| `coordination.admin.decline` | Decline | ප්‍රතික්ෂේප කරන්න |
| `coordination.admin.end` | End the coordination | සම්බන්ධීකරණය අවසන් කරන්න |
| `coordination.admin.why` | Why? | ඇයි? |
| `coordination.admin.whyHint` | The customer sees this. | පාරිභෝගිකයාට මෙය පෙනේ. |

## legal

| Key | English | Sinhala |
| --- | --- | --- |
| `legal.updated` | Last updated: {date} | අවසන් වරට යාවත්කාලීන කළේ: {date} |
| `legal.contents` | On this page | මෙම පිටුවේ |
| `legal.questions` | Questions? | ප්‍රශ්න තිබේද? |
| `legal.questionsText` | Write to us and we'll answer. | අපට ලියන්න, අපි පිළිතුරු දෙන්නෙමු. |
| `legal.contact` | Contact us | අපව අමතන්න |

## legalPages

| Key | English | Sinhala |
| --- | --- | --- |
| `legalPages.privacy.title` | Privacy Policy | රහස්‍යතා ප්‍රතිපත්තිය |
| `legalPages.privacy.metaDescription` | What FixIT knows about you, who can see it, and what you can ask us to do with it. | FixIT ඔබ ගැන දන්නා දේ, එය දැකිය හැක්කේ කාටද, සහ ඒ ගැන ඔබට අපෙන් ඉල්ලිය හැකි දේ. |
| `legalPages.privacy.intro` | FixIT connects customers with professionals across Sri Lanka. To do that we need some details about you. This page says which ones, who can see them, and what you can ask us to do with them. | FixIT ශ්‍රී ලංකාව පුරා පාරිභෝගිකයින් සහ වෘත්තිකයින් සම්බන්ධ කරයි. ඒ සඳහා අපට ඔබ ගැන විස්තර කිහිපයක් අවශ්‍යයි. ඒ මොනවාද, ඒවා දැකිය හැක්කේ කාටද, සහ ඒවා ගැන ඔබට අපෙන් ඉල්ලිය හැකි දේ මෙම පිටුවේ ඇත. |
| `legalPages.privacy.sections[0].title` | What we collect | අපි එකතු කරන දේ |
| `legalPages.privacy.sections[0].text` | Only what we need to run FixIT: | FixIT පවත්වාගෙන යාමට අවශ්‍ය දේ පමණි: |
| `legalPages.privacy.sections[0].points[0]` | From everyone: your name, email address, phone number and password. We can't read your password: we only keep a scrambled form of it. | සියලු දෙනාගෙන්: ඔබේ නම, විද්‍යුත් තැපැල් ලිපිනය, දුරකථන අංකය සහ මුරපදය. ඔබේ මුරපදය අපට කියවිය නොහැක: අපි තබා ගන්නේ එහි කේතනය කළ ස්වරූපයක් පමණි. |
| `legalPages.privacy.sections[0].points[1]` | From customers: your district and landmark, a second contact person if you give one, and what you put in your jobs: descriptions, photos, documents and voice notes. When you confirm a booking, also the exact address of the work. | පාරිභෝගිකයින්ගෙන්: ඔබේ දිස්ත්‍රික්කය සහ ළඟම සලකුණ, ඔබ ලබා දුන්නේ නම් තවත් සම්බන්ධතා පුද්ගලයෙකු, සහ ඔබේ වැඩවලට ඔබ එක් කරන විස්තර, ඡායාරූප, ලේඛන සහ හඬ සටහන්. වෙන් කිරීමක් තහවුරු කරන විට, වැඩය කරන නිවැරදි ලිපිනයද. |
| `legalPages.privacy.sections[0].points[2]` | From professionals: your photo, addresses, NIC or business registration number and copies, certificates, experience, the work you do, where you work, and pictures of past work. | වෘත්තිකයින්ගෙන්: ඔබේ ඡායාරූපය, ලිපින, NIC හෝ ව්‍යාපාර ලියාපදිංචි අංකය සහ පිටපත්, සහතික, පළපුරුද්ද, ඔබ කරන වැඩ, වැඩ කරන ප්‍රදේශ, සහ කළ වැඩවල පින්තූර. |
| `legalPages.privacy.sections[0].points[3]` | What you do on FixIT: quotations, bookings, messages, progress updates, reviews and disputes. | ඔබ FixIT හි කරන දේ: මිල ගණන්, වෙන් කිරීම්, පණිවිඩ, ප්‍රගති යාවත්කාලීන, සමාලෝචන සහ පැමිණිලි. |
| `legalPages.privacy.sections[0].points[4]` | For security: the internet address of failed logins and of very frequent requests. | ආරක්ෂාව සඳහා: අසාර්ථක ඇතුළු වීම්වල සහ ඉතා නිතර එන ඉල්ලීම්වල අන්තර්ජාල ලිපිනය. |
| `legalPages.privacy.sections[1].title` | What we use it for | අපි ඒවා භාවිතා කරන්නේ ඇයි |
| `legalPages.privacy.sections[1].text` | We use your details to: | අපි ඔබේ විස්තර භාවිතා කරන්නේ: |
| `legalPages.privacy.sections[1].points[0]` | show your job to professionals who can do it, and their quotations to you | ඔබේ වැඩය එය කළ හැකි වෘත්තිකයින්ට සහ ඔවුන්ගේ මිල ගණන් ඔබට පෙන්වීමට |
| `legalPages.privacy.sections[1].points[1]` | check who professionals are before we give them the Verified badge | තහවුරු කළ ලාංඡනය දීමට පෙර වෘත්තිකයින් කවුදැයි පරීක්ෂා කිරීමට |
| `legalPages.privacy.sections[1].points[2]` | let both sides of a booking reach each other | වෙන් කිරීමක දෙපාර්ශවයට එකිනෙකා හා සම්බන්ධ වීමට ඉඩ දීමට |
| `legalPages.privacy.sections[1].points[3]` | tell you what happens on your jobs, and send emails about your account | ඔබේ වැඩවල සිදුවන දේ ඔබට දැන්වීමට, සහ ඔබේ ගිණුම ගැන විද්‍යුත් තැපැල් පණිවිඩ යැවීමට |
| `legalPages.privacy.sections[1].points[4]` | settle disputes, answer your questions, and stop misuse | පැමිණිලි විසඳීමට, ඔබේ ප්‍රශ්නවලට පිළිතුරු දීමට සහ අයුතු භාවිතය වැළැක්වීමට |
| `legalPages.privacy.sections[2].title` | Who can see what | කාට කුමක් දැකිය හැකිද |
| `legalPages.privacy.sections[2].text` | Most of your details are never public: | ඔබේ බොහෝ විස්තර කිසිදා ප්‍රසිද්ධියේ නොපෙන්වයි: |
| `legalPages.privacy.sections[2].points[0]` | Anyone can see a verified professional's name, photo, description, work, districts, past work and reviews. | තහවුරු කළ වෘත්තිකයෙකුගේ නම, ඡායාරූපය, විස්තරය, වැඩ, දිස්ත්‍රික්ක, කළ වැඩ සහ සමාලෝචන ඕනෑම කෙනෙකුට දැකිය හැක. |
| `legalPages.privacy.sections[2].points[1]` | Professionals see a job's description and general area, not the customer's phone number or exact address. Those are shared only after both sides confirm the booking, and only with the professional who is booked. | වෘත්තිකයින්ට පෙනෙන්නේ වැඩයේ විස්තරය සහ සාමාන්‍ය ප්‍රදේශයයි, පාරිභෝගිකයාගේ දුරකථන අංකය හෝ නිවැරදි ලිපිනය නොවේ. ඒවා බෙදා ගන්නේ දෙපාර්ශවයම වෙන් කිරීම තහවුරු කළ පසු, වෙන් කළ වෘත්තිකයා සමඟ පමණි. |
| `legalPages.privacy.sections[2].points[2]` | NIC and business registration numbers, their copies and certificates are seen only by FixIT's administrators, to check who a professional is. | NIC සහ ව්‍යාපාර ලියාපදිංචි අංක, ඒවායේ පිටපත් සහ සහතික දකින්නේ වෘත්තිකයෙකු කවුදැයි පරීක්ෂා කිරීමට FixIT පරිපාලකයින් පමණි. |
| `legalPages.privacy.sections[2].points[3]` | A quotation is seen by the professional who sent it, the customer, and FixIT's administrators. Other professionals can't see it. | මිල ගණනක් දකින්නේ එය යැවූ වෘත්තිකයා, පාරිභෝගිකයා සහ FixIT පරිපාලකයින් පමණි. අනෙක් වෘත්තිකයින්ට එය දැකිය නොහැක. |
| `legalPages.privacy.sections[2].points[4]` | A job's chat is seen only by the customer and the professional who is booked. | වැඩයක කතාබහ දකින්නේ පාරිභෝගිකයා සහ වෙන් කළ වෘත්තිකයා පමණි. |
| `legalPages.privacy.sections[3].title` | Who else handles it | ඒවා හසුරුවන වෙනත් අය |
| `legalPages.privacy.sections[3].text` | We don't sell your details, and we don't share them for advertising. Companies that run our servers, store our files and deliver our emails handle them for us, and only for that. Some of them keep data outside Sri Lanka. We give details to the authorities when the law requires it. | අපි ඔබේ විස්තර විකුණන්නේ නැත, වෙළඳ දැන්වීම් සඳහා බෙදා ගන්නේද නැත. අපගේ සේවාදායක පවත්වාගෙන යන, ගොනු ගබඩා කරන සහ විද්‍යුත් තැපැල් පණිවිඩ යවන සමාගම් අප වෙනුවෙන් ඒවා හසුරුවන්නේ ඒ සඳහා පමණි. ඒවායින් සමහරක් දත්ත තබා ගන්නේ ශ්‍රී ලංකාවෙන් පිටතය. නීතියෙන් අවශ්‍ය වූ විට අපි බලධාරීන්ට විස්තර ලබා දෙන්නෙමු. |
| `legalPages.privacy.sections[4].title` | Cookies | කුකීස් |
| `legalPages.privacy.sections[4].text` | We use two cookies, and FixIT needs both: one keeps you logged in, and one remembers your language. We have no advertising or tracking cookies. | අපි කුකීස් දෙකක් භාවිතා කරන අතර, FixIT ක්‍රියා කිරීමට ඒ දෙකම අවශ්‍යයි: එකක් ඔබව ඇතුළු වූ තත්ත්වයේ තබයි, අනෙක ඔබේ භාෂාව මතක තබා ගනී. වෙළඳ දැන්වීම් හෝ ලුහුබැඳීමේ කුකීස් අපට නැත. |
| `legalPages.privacy.sections[5].title` | How we protect it | අපි ඒවා ආරක්ෂා කරන ආකාරය |
| `legalPages.privacy.sections[5].text` | Connections to FixIT are encrypted. Private files are kept apart from public ones and only open through links that stop working after a short time. Administrators' important actions are recorded. No system is perfectly safe: if something happens that puts you at risk, we'll tell you. | FixIT වෙත සම්බන්ධතා කේතනය කර ඇත. පෞද්ගලික ගොනු ප්‍රසිද්ධ ගොනුවලින් වෙන්ව තබා ඇති අතර, ඒවා විවෘත වන්නේ කෙටි කාලයකින් අවලංගු වන සබැඳිවලින් පමණි. පරිපාලකයින්ගේ වැදගත් ක්‍රියා සටහන් වේ. කිසිදු පද්ධතියක් සම්පූර්ණයෙන්ම ආරක්ෂිත නොවේ: ඔබට අවදානමක් වන දෙයක් සිදුවුවහොත්, අපි ඔබට දන්වන්නෙමු. |
| `legalPages.privacy.sections[6].title` | How long we keep it | අපි ඒවා තබා ගන්නා කාලය |
| `legalPages.privacy.sections[6].text` | We keep your details while you have an account. If you ask us to close it, we delete or anonymise what we don't need any more. We keep records of finished jobs, reviews and disputes for as long as the law asks us to, or while a dispute may still come up. | ඔබට ගිණුමක් ඇති තාක් අපි ඔබේ විස්තර තබා ගනිමු. එය වසා දැමීමට ඔබ ඉල්ලුවහොත්, තවදුරටත් අවශ්‍ය නැති දේ අපි මකා දමමු, නැතහොත් ඔබව හඳුනාගත නොහැකි කරමු. නිම කළ වැඩ, සමාලෝචන සහ පැමිණිලි පිළිබඳ වාර්තා නීතියෙන් අවශ්‍ය කාලයක්, හෝ පැමිණිල්ලක් ඇති විය හැකි තාක් තබා ගනිමු. |
| `legalPages.privacy.sections[7].title` | What you can ask us | ඔබට අපෙන් ඉල්ලිය හැකි දේ |
| `legalPages.privacy.sections[7].text` | Sri Lanka's Personal Data Protection Act gives you rights over your personal details. You can correct most of them yourself on your profile. Contact us to: | ශ්‍රී ලංකාවේ පුද්ගලික දත්ත ආරක්ෂණ පනත ඔබේ පුද්ගලික විස්තර පිළිබඳව ඔබට අයිතිවාසිකම් ලබා දෙයි. ඒවායින් බොහොමයක් ඔබේ පැතිකඩෙන් ඔබටම නිවැරදි කළ හැක. මේවා සඳහා අපව අමතන්න: |
| `legalPages.privacy.sections[7].points[0]` | get a copy of what we know about you | අපි ඔබ ගැන දන්නා දේවල පිටපතක් ලබා ගැනීමට |
| `legalPages.privacy.sections[7].points[1]` | have something corrected or deleted | යමක් නිවැරදි කිරීමට හෝ මකා දැමීමට |
| `legalPages.privacy.sections[7].points[2]` | close your account | ඔබේ ගිණුම වසා දැමීමට |
| `legalPages.privacy.sections[7].points[3]` | object to how we use your details | අපි ඔබේ විස්තර භාවිතා කරන ආකාරයට විරෝධය පෑමට |
| `legalPages.privacy.sections[8].title` | Changes to this page | මෙම පිටුවේ වෙනස්කම් |
| `legalPages.privacy.sections[8].text` | If we change how we use your details, we'll change this page and its date. If it's an important change, we'll tell you on FixIT first. | අපි ඔබේ විස්තර භාවිතා කරන ආකාරය වෙනස් කළහොත්, මෙම පිටුව සහ එහි දිනය වෙනස් කරන්නෙමු. එය වැදගත් වෙනසක් නම්, පළමුව FixIT හරහා ඔබට දන්වන්නෙමු. |
| `legalPages.terms.title` | Terms of Service | සේවා කොන්දේසි |
| `legalPages.terms.metaDescription` | The rules for using FixIT, for customers and professionals. | පාරිභෝගිකයින් සහ වෘත්තිකයින් සඳහා FixIT භාවිතා කිරීමේ නීති. |
| `legalPages.terms.intro` | These are the rules for using FixIT. By creating an account, you agree to them. Please read them: they say what FixIT does, and what it doesn't. | මේ FixIT භාවිතා කිරීමේ නීතියි. ගිණුමක් සෑදීමෙන් ඔබ මේවාට එකඟ වේ. කරුණාකර මේවා කියවන්න: FixIT කරන දේ සහ නොකරන දේ මෙහි ඇත. |
| `legalPages.terms.sections[0].title` | What FixIT is | FixIT යනු කුමක්ද |
| `legalPages.terms.sections[0].text` | FixIT is a place where customers post jobs and independent professionals offer to do them. The agreement for the work is between the customer and the professional. FixIT isn't part of it, doesn't employ the professionals, and doesn't do the work. | FixIT යනු පාරිභෝගිකයින් වැඩ පළ කරන, ස්වාධීන වෘත්තිකයින් ඒවා කිරීමට ඉදිරිපත් වන තැනකි. වැඩය සඳහා වන ගිවිසුම පාරිභෝගිකයා සහ වෘත්තිකයා අතර එකකි. FixIT එහි පාර්ශවයක් නොවේ, වෘත්තිකයින් සේවයේ යොදවන්නේද නැත, වැඩය කරන්නේද නැත. |
| `legalPages.terms.sections[1].title` | Your account | ඔබේ ගිණුම |
| `legalPages.terms.sections[1].text` | To use FixIT: | FixIT භාවිතා කිරීමට: |
| `legalPages.terms.sections[1].points[0]` | you must be at least 18 | ඔබට අවම වශයෙන් වයස අවුරුදු 18ක් විය යුතුය |
| `legalPages.terms.sections[1].points[1]` | the details you give must be true and your own | ඔබ දෙන විස්තර සත්‍ය, ඔබේම ඒවා විය යුතුය |
| `legalPages.terms.sections[1].points[2]` | keep your password to yourself: you're responsible for what is done with your account | ඔබේ මුරපදය වෙන කිසිවෙකුට නොදෙන්න: ඔබේ ගිණුමෙන් කරන දේට වගකිව යුත්තේ ඔබයි |
| `legalPages.terms.sections[1].points[3]` | tell us straight away if somebody else has used it | වෙනත් අයෙකු එය භාවිතා කර ඇත්නම් වහාම අපට දන්වන්න |
| `legalPages.terms.sections[2].title` | If you're a customer | ඔබ පාරිභෝගිකයෙකු නම් |
| `legalPages.terms.sections[2].text` | When you post a job: | ඔබ වැඩක් පළ කරන විට: |
| `legalPages.terms.sections[2].points[0]` | describe the work honestly and completely, so professionals can give a fair price | වෘත්තිකයින්ට සාධාරණ මිලක් දීමට හැකි වන සේ, වැඩය අවංකව සහ සම්පූර්ණයෙන් විස්තර කරන්න |
| `legalPages.terms.sections[2].points[1]` | you choose the professional: we never choose for you, and the cheapest quotation isn't always the best | වෘත්තිකයා තෝරන්නේ ඔබයි: අපි කිසිදා ඔබ වෙනුවෙන් තෝරන්නේ නැත, අඩුම මිල සැමවිටම හොඳම එක නොවේ |
| `legalPages.terms.sections[2].points[2]` | once you both confirm, keep to the price, date and scope you agreed | දෙදෙනාම තහවුරු කළ පසු, එකඟ වූ මිලට, දිනයට සහ වැඩ ප්‍රමාණයට අනුව කටයුතු කරන්න |
| `legalPages.terms.sections[2].points[3]` | give safe access to the place, and pay for work done as agreed | ස්ථානයට ආරක්ෂිතව පිවිසීමට ඉඩ දී, කළ වැඩයට එකඟ වූ පරිදි ගෙවන්න |
| `legalPages.terms.sections[3].title` | If you're a professional | ඔබ වෘත්තිකයෙකු නම් |
| `legalPages.terms.sections[3].text` | When you offer your work: | ඔබ ඔබේ සේවය ඉදිරිපත් කරන විට: |
| `legalPages.terms.sections[3].points[0]` | quote only for work you can do, and that you may do by law | මිල ගණන් දෙන්නේ ඔබට කළ හැකි, නීතියෙන් ඔබට කිරීමට අවසර ඇති වැඩවලට පමණි |
| `legalPages.terms.sections[3].points[1]` | say clearly what the price includes and what it doesn't | මිලට ඇතුළත් දේ සහ නැති දේ පැහැදිලිව කියන්න |
| `legalPages.terms.sections[3].points[2]` | once you both confirm, turn up on time and do the work safely and well | දෙදෙනාම තහවුරු කළ පසු, වේලාවට පැමිණ, වැඩය ආරක්ෂිතව සහ හොඳින් කරන්න |
| `legalPages.terms.sections[3].points[3]` | use the customer's address and phone number only for that job | පාරිභෝගිකයාගේ ලිපිනය සහ දුරකථන අංකය භාවිතා කරන්නේ එම වැඩයට පමණි |
| `legalPages.terms.sections[3].points[4]` | your taxes, insurance and permits are up to you | ඔබේ බදු, රක්ෂණ සහ බලපත්‍ර ඔබේ වගකීමකි |
| `legalPages.terms.sections[4].title` | The Verified badge | තහවුරු කළ ලාංඡනය |
| `legalPages.terms.sections[4].text` | Verified means we've checked the identity documents a professional sent us. It isn't a guarantee of their work. Read their reviews and look at their past work before you choose. | තහවුරු කළ යන්නෙන් අදහස් වන්නේ වෘත්තිකයෙකු අපට එවූ හැඳුනුම් ලේඛන අපි පරීක්ෂා කළ බවයි. එය ඔවුන්ගේ වැඩ පිළිබඳ සහතිකයක් නොවේ. තෝරා ගැනීමට පෙර ඔවුන්ගේ සමාලෝචන කියවා, කළ වැඩ බලන්න. |
| `legalPages.terms.sections[5].title` | Payments | ගෙවීම් |
| `legalPages.terms.sections[5].text` | Customers pay professionals directly. FixIT doesn't take, hold or refund payments for jobs, and using FixIT is free at the moment. | පාරිභෝගිකයින් වෘත්තිකයින්ට සෘජුවම ගෙවයි. FixIT වැඩ සඳහා මුදල් ලබා ගන්නේ, තබා ගන්නේ හෝ ආපසු ගෙවන්නේ නැත. දැනට FixIT භාවිතා කිරීම නොමිලේ. |
| `legalPages.terms.sections[6].title` | If something goes wrong | යමක් වැරදුණහොත් |
| `legalPages.terms.sections[6].text` | Talk to each other first. If that doesn't settle it, open a dispute on the job's page. Both sides can send statements and evidence, and FixIT decides whether the job is complete, needs more work, or is cancelled. That decision is about the job on FixIT. It doesn't take away your right to go to court. | පළමුව එකිනෙකා සමඟ කතා කරන්න. එයින් විසඳෙන්නේ නැත්නම්, වැඩයේ පිටුවෙන් පැමිණිල්ලක් ඉදිරිපත් කරන්න. දෙපාර්ශවයටම ප්‍රකාශ සහ සාක්ෂි එවිය හැකි අතර, වැඩය නිමද, තව වැඩ අවශ්‍යද, නැතහොත් අවලංගුද යන්න FixIT තීරණය කරයි. එම තීරණය FixIT හි ඇති වැඩයට අදාළ එකකි. උසාවියට යාමට ඔබට ඇති අයිතිය එයින් අහිමි නොවේ. |
| `legalPages.terms.sections[7].title` | What isn't allowed | අවසර නැති දේ |
| `legalPages.terms.sections[7].text` | Don't use FixIT to: | FixIT මේවාට භාවිතා නොකරන්න: |
| `legalPages.terms.sections[7].points[0]` | break the law, or offer work that does | නීතිය කඩ කිරීමට, හෝ නීති විරෝධී වැඩ ඉදිරිපත් කිරීමට |
| `legalPages.terms.sections[7].points[1]` | post false jobs, quotations or reviews | ව්‍යාජ වැඩ, මිල ගණන් හෝ සමාලෝචන පළ කිරීමට |
| `legalPages.terms.sections[7].points[2]` | insult, threaten or discriminate against people | අයට අපහාස කිරීමට, තර්ජනය කිරීමට හෝ වෙනස්කම් කිරීමට |
| `legalPages.terms.sections[7].points[3]` | share other people's private details | වෙනත් අයගේ පෞද්ගලික විස්තර බෙදා ගැනීමට |
| `legalPages.terms.sections[7].points[4]` | send advertising, or copy data from the site in bulk | වෙළඳ දැන්වීම් යැවීමට, හෝ වෙබ් අඩවියේ දත්ත විශාල වශයෙන් පිටපත් කිරීමට |
| `legalPages.terms.sections[7].points[5]` | get around the site's security | වෙබ් අඩවියේ ආරක්ෂාව මඟහැරීමට |
| `legalPages.terms.sections[8].title` | What we may do | අපට කළ හැකි දේ |
| `legalPages.terms.sections[8].text` | If somebody breaks these rules, or puts others at risk, we may hide a review, cancel a job, or suspend an account. We'll say why. If you think we got it wrong, contact us. | යමෙකු මෙම නීති කඩ කළහොත්, හෝ අන් අය අවදානමේ හෙළුවහොත්, අපට සමාලෝචනයක් සැඟවීමට, වැඩක් අවලංගු කිරීමට හෝ ගිණුමක් අත්හිටුවීමට හැක. ඊට හේතුව අපි කියන්නෙමු. අප වැරදි යැයි ඔබ සිතන්නේ නම්, අපව අමතන්න. |
| `legalPages.terms.sections[9].title` | What we're responsible for | අපගේ වගකීම |
| `legalPages.terms.sections[9].text` | We do our best to keep FixIT running and safe, but we can't promise it will always work or have no mistakes. As far as the law allows, we aren't responsible for the work professionals do, for what users say or don't do, or for losses that come from them. Nothing here limits a responsibility the law doesn't let us limit. | FixIT ක්‍රියාත්මකව සහ ආරක්ෂිතව තබා ගැනීමට අපි උපරිමයෙන් කටයුතු කරමු. නමුත් එය සැමවිටම ක්‍රියා කරන බවට හෝ එහි වැරදි නැති බවට පොරොන්දු විය නොහැක. නීතියෙන් ඉඩ දෙන තාක් දුරට, වෘත්තිකයින් කරන වැඩ, පරිශීලකයින් කියන හෝ නොකරන දේ, සහ ඒවායින් සිදුවන පාඩු සඳහා අපි වගකියන්නේ නැත. නීතියෙන් සීමා කළ නොහැකි වගකීමක් මෙයින් සීමා නොවේ. |
| `legalPages.terms.sections[10].title` | The law, and changes to these rules | නීතිය සහ මෙම කොන්දේසිවල වෙනස්කම් |
| `legalPages.terms.sections[10].text` | The law of Sri Lanka applies to these terms. We may change them. If a change is important, we'll tell you on FixIT before it starts. If you go on using FixIT after that, you agree to the new terms. | මෙම කොන්දේසිවලට අදාළ වන්නේ ශ්‍රී ලංකාවේ නීතියයි. අපට මේවා වෙනස් කළ හැක. වෙනසක් වැදගත් නම්, එය ආරම්භ වීමට පෙර FixIT හරහා ඔබට දන්වන්නෙමු. ඉන්පසුත් ඔබ FixIT භාවිතා කරන්නේ නම්, ඔබ නව කොන්දේසිවලට එකඟ වේ. |
