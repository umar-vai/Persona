/* Giving systems, aid donors, NGO counts and notable NGOs.
   Plain data for the Zakat section and the NGO hub. Offline, no imports.
   Figures checked against public sources in December 2026. Rough estimates are marked in the text. */
(function () {
  window.GIVING_AS_OF = 'December 2026';

  window.GIVING = [
    {
      id: 'zakat', n: 'Zakat', kind: 'religious',
      what: 'Muslims who have more than a set minimum of savings (the nisab) give 2.5 percent of that wealth each year to people in need, such as the poor, debtors and travellers.',
      amount: 'a rough estimate of 200 billion to 1 trillion US dollars a year worldwide; no one measures it exactly, and a recent estimate says about 350 billion if everyone who owes it paid in full',
      value: 300, year: 2015,
      who: 'Muslims give, often directly to neighbours or through mosques, charities and state zakat funds; people in need receive it.',
      src: [
        ['An Act of Faith: Humanitarian financing and Zakat (Global Humanitarian Assistance, 2015)', 'https://library.alnap.org/node/55544'],
        ['UK DFID helpdesk: Using Zakat for international development', 'https://www.gov.uk/dfid-research-outputs/using-zakat-for-international-development'],
        ['UNHCR Islamic Philanthropy Report 2025', 'https://zakat.unhcr.org/annualreport/annual-2025/executive-summary/']
      ]
    },
    {
      id: 'sadaqah', n: 'Sadaqah', kind: 'religious',
      what: 'Voluntary charity in Islam: any amount, at any time, given out of kindness, on top of zakat.',
      amount: 'no reliable separate world total; it is usually counted together with zakat in the 200 billion to 1 trillion US dollar range',
      value: null, year: 2025,
      who: 'Anyone can give to anyone in need, from a coin for a neighbour to gifts to big charities; for example UNHCR alone received about 16 million US dollars of sadaqah in 2025.',
      src: [
        ['UNHCR Islamic Philanthropy Report 2025', 'https://zakat.unhcr.org/annualreport/annual-2025/executive-summary/'],
        ['The New Humanitarian: a faith based aid revolution in the Muslim world', 'https://www.thenewhumanitarian.org/report/95564/analysis-faith-based-aid-revolution-muslim-world']
      ]
    },
    {
      id: 'waqf', n: 'Waqf (Islamic endowment)', kind: 'religious',
      what: 'A person gives land, buildings or money forever; the thing itself is kept and only its income is spent on schools, hospitals, wells or the poor.',
      amount: 'waqf assets worldwide are roughly estimated at 700 billion to 1 trillion US dollars; this is a store of wealth, not a yearly gift, so it is not shown on the yearly chart',
      value: null, year: 2026,
      who: 'Families, rulers and companies set up waqfs; communities use the income for public good for centuries.',
      src: [
        ['Human Appeal: The Waqf Fund launch, citing World Bank, INCEIF and ISRA estimates (2026)', 'https://humanappeal.org.uk/news/2026/01/human-appeal-s-new-subsidiary-the-waqf-fund-launched-into-700-billion-global-market'],
        ['Free Malaysia Today: Waqf has potential to address poverty (2023)', 'https://www.freemalaysiatoday.com/category/business/2023/07/20/waqf-has-potential-to-address-poverty-says-sc-chairman']
      ]
    },
    {
      id: 'tithe', n: 'Christian giving (tithes and offerings)', kind: 'religious',
      what: 'Many Christians give a tithe (a tenth of income) or offerings to churches and Christian charities.',
      amount: 'a rough estimate of about 896 billion US dollars given to Christian causes worldwide in 2022 (Center for the Study of Global Christianity)',
      value: 896, year: 2022,
      who: 'Church members give, mostly in rich countries; churches, missions, schools and charities receive it, and most of it stays inside the giving country.',
      src: [
        ['Mission Frontiers, using Center for the Study of Global Christianity data', 'https://www.missionfrontiers.org/issue/article/giving'],
        ['Center for the Study of Global Christianity quick facts', 'https://gcts.edu/center-for-global-christianity/research/quick-facts']
      ]
    },
    {
      id: 'oda', n: 'Official development assistance (all OECD DAC donors)', kind: 'government',
      what: 'Rich country governments give grants and cheap loans to poorer countries for health, food, schools and emergencies; the OECD counts it in one standard way.',
      amount: 'about 174 billion US dollars of ODA in 2025 (early figures), down about 23 percent from about 215 billion in 2024, the biggest one year fall ever recorded',
      value: 174.3, year: 2025,
      who: 'The 30 plus governments of the OECD Development Assistance Committee give; low and middle income countries, UN agencies and NGOs receive.',
      src: [
        ['OECD: International aid fell sharply in 2025 (April 2026)', 'https://www.oecd.org/en/about/news/press-releases/2026/04/international-aid-fell-sharply-in-2025-says-oecd.html'],
        ['OECD: Final ODA statistics for 2024', 'https://www.oecd.org/en/data/insights/data-explainers/2025/12/final-oecd-statistics-on-oda-and-other-development-finance-flows-in-2024-key-figures-and-trends.html']
      ]
    },
    {
      id: 'usaid', n: 'United States foreign aid (USAID closed)', kind: 'government',
      what: 'The United States long gave the most aid in the world through USAID; in 2025 the government cancelled most USAID programmes, USAID stopped giving aid on 1 July 2025, and what was left moved into the State Department.',
      amount: 'about 29 billion US dollars of ODA in 2025 (early figures), down about 57 percent from about 63 billion in 2024',
      value: 29.0, year: 2025,
      who: 'US taxpayers fund it through Congress; health, food and refugee programmes in poorer countries received it, and about 6,780 of 7,510 USAID awards were ended between January 2025 and March 2026.',
      src: [
        ['NPR: USAID officially shuts down (July 2025)', 'https://www.npr.org/2025/07/01/nx-s1-5451372/usaid-officially-shuts-down-and-merges-remaining-operations-with-state-department'],
        ['US GAO report GAO 26 108607 (2026)', 'https://www.gao.gov/products/gao-26-108607'],
        ['OECD: International aid fell sharply in 2025', 'https://www.oecd.org/en/about/news/press-releases/2026/04/international-aid-fell-sharply-in-2025-says-oecd.html']
      ]
    },
    {
      id: 'germany', n: 'Germany aid', kind: 'government',
      what: 'The German government gives grants and loans through its development ministry, GIZ and the KfW bank.',
      amount: 'about 29.1 billion US dollars of ODA in 2025 (early figures), 0.56 percent of national income; Germany became the largest donor for the first time',
      value: 29.1, year: 2025,
      who: 'German taxpayers give; partner countries, UN agencies, the EU and NGOs receive.',
      src: [
        ['OECD Development Co operation Profile: Germany', 'https://www.oecd.org/en/publications/development-co-operation-profiles_04b376d7-en/germany_460a37b1-en.html'],
        ['Hellenic Aid summary of OECD 2025 figures', 'https://hellenicaid.mfa.gr/en/preliminary-official-development-assistance-oda-levels-in-2025/']
      ]
    },
    {
      id: 'eu', n: 'European Union institutions aid', kind: 'multilateral',
      what: 'The European Commission and the European Investment Bank spend money that EU member countries put in together, on development, neighbours and emergencies.',
      amount: 'about 26.1 billion US dollars of ODA in 2025 (early figures), the third largest donor',
      value: 26.1, year: 2025,
      who: 'EU member countries give through the EU budget; partner countries such as Ukraine and countries in Africa receive.',
      src: [
        ['OECD Development Co operation Profile: EU institutions', 'https://www.oecd.org/en/publications/development-co-operation-profiles_04b376d7-en/european-union-institutions_e27f9002-en.html']
      ]
    },
    {
      id: 'ukaid', n: 'UK aid', kind: 'government',
      what: 'The UK government gives aid through the Foreign, Commonwealth and Development Office; it is cutting aid to 0.3 percent of national income by 2027 to pay for defence.',
      amount: 'about 17.2 billion US dollars (about 13.0 billion British pounds) of ODA in 2025, 0.43 percent of national income',
      value: 17.2, year: 2025,
      who: 'UK taxpayers give; poorer countries, UN agencies and charities receive, and a large share is spent inside the UK on refugees and asylum seekers.',
      src: [
        ['UK Statistics on International Development: provisional ODA spend 2025', 'https://www.gov.uk/government/statistics/statistics-on-international-development-provisional-uk-official-development-assistance-spend-2025'],
        ['OECD Development Co operation Profile: United Kingdom', 'https://www.oecd.org/en/publications/development-co-operation-profiles_04b376d7-en/united-kingdom_052bbc63-en.html']
      ]
    },
    {
      id: 'japan', n: 'Japan aid', kind: 'government',
      what: 'Japan gives aid mostly through JICA, with many low interest loans for roads, ports and power in Asia and Africa.',
      amount: 'about 16.2 billion US dollars of ODA in 2025 (early figures), 0.35 percent of national income',
      value: 16.2, year: 2025,
      who: 'Japanese taxpayers give; mainly Asian and African countries receive.',
      src: [
        ['Japan Ministry of Foreign Affairs press release on 2025 ODA', 'https://www.mofa.go.jp/press/release/pressite_000001_02258.html']
      ]
    },
    {
      id: 'ida', n: 'World Bank IDA', kind: 'multilateral',
      what: 'The part of the World Bank that helps the poorest countries with grants and very low interest loans that are paid back over 30 to 50 years.',
      amount: 'about 33.8 billion US dollars of new commitments in the year to June 2025, of which about 8.2 billion were grants',
      value: 33.8, year: 2025,
      who: 'Rich and middle income governments refill IDA every three years and it also borrows on markets; about 75 of the poorest countries receive, two thirds of it in Africa.',
      src: [
        ['IDA: Financing', 'https://ida.worldbank.org/en/financing'],
        ['IDA Information Statement FY25', 'https://thedocs.worldbank.org/en/doc/f09629025297c215d7e5b97851f50a7d-0340022025/original/IDA-Information-Statement-FY25.pdf']
      ]
    },
    {
      id: 'imf', n: 'IMF lending', kind: 'multilateral',
      what: 'The International Monetary Fund lends money to countries in a money crisis; these are loans that must be paid back with interest, not gifts.',
      amount: 'about 40 billion US dollars of new loans to 18 countries in the year to April 2026; countries owed the IMF about 165 billion US dollars in total',
      value: 40, year: 2026,
      who: 'All 191 member countries put money in; countries with debt or currency crises, such as Argentina, Egypt, Ukraine and Pakistan, borrow.',
      src: [
        ['IMF Annual Report 2026: Lending', 'https://www.imf.org/annual-report/2026/what-we-do/lending/'],
        ['IMF: Total credit outstanding', 'https://www.imf.org/external/np/fin/tad/extcred1.aspx']
      ]
    },
    {
      id: 'un', n: 'UN agencies (WFP, UNICEF, UNHCR)', kind: 'multilateral',
      what: 'UN agencies run food aid, child health and refugee help; they have no taxes and live on what governments and the public give each year.',
      amount: 'about 18.5 billion US dollars together in 2025: WFP about 6.5 billion (down a third from 9.8 billion), UNICEF about 8.1 billion, UNHCR about 3.9 billion',
      value: 18.5, year: 2025,
      who: 'Governments give most of it, plus companies and the public; people in famines, wars and refugee camps receive.',
      src: [
        ['WFP: Contributions to WFP', 'https://www.wfp.org/funding/2025'],
        ['UNICEF Funding Compendium 2025', 'https://www.unicef.org/reports/funding-compendium-2025'],
        ['UNHCR Global Report 2025', 'https://www.unhcr.org/publications/global-report-2025']
      ]
    },
    {
      id: 'gulf', n: 'Gulf donors (Saudi Arabia, UAE, Qatar)', kind: 'government',
      what: 'Gulf governments give aid through funds and agencies such as the Saudi Fund for Development, KSrelief, the UAE Aid Agency and the Qatar Fund for Development.',
      amount: 'about 8 billion US dollars of ODA in 2024: Saudi Arabia about 5.6 billion, UAE about 1.7 billion, Qatar about 0.66 billion',
      value: 8.0, year: 2024,
      who: 'Gulf governments give; mostly Muslim majority countries such as Yemen, Egypt, Sudan, Syria and Palestine receive.',
      src: [
        ['OECD Development Co operation Profile: Saudi Arabia', 'https://www.oecd.org/en/publications/development-co-operation-profiles_04b376d7-en/saudi-arabia_8d6207ae-en.html'],
        ['OECD Development Co operation Profile: United Arab Emirates', 'https://www.oecd.org/en/publications/development-co-operation-profiles_04b376d7-en/united-arab-emirates_f39888ef-en.html'],
        ['Devex: From China to the Gulf, the donors reshaping global development', 'https://www.devex.com/news/from-china-to-the-gulf-the-donors-reshaping-global-development-110697']
      ]
    },
    {
      id: 'china', n: 'China development finance', kind: 'government',
      what: 'Chinese state banks and agencies lend and give money abroad, mostly loans for roads, railways, ports and power, plus rescue loans to countries in trouble.',
      amount: 'about 141 billion US dollars of aid and credit in 2023 (AidData estimate); most of it is loans, not gifts',
      value: 141, year: 2023,
      who: 'Chinese state lenders give or lend; developing countries, and lately also companies in rich countries, receive.',
      src: [
        ['AidData: Chasing China report', 'https://docs.aiddata.org/reports/chasing-china/Chasing_China_Executive_Summary.pdf'],
        ['AidData: China research', 'https://aiddata.org/china']
      ]
    },
    {
      id: 'remit', n: 'Remittances (money sent home by migrants)', kind: 'private',
      what: 'People working in another country send part of their pay home to their families.',
      amount: 'about 685 billion US dollars to low and middle income countries in 2024 (World Bank); IFAD estimates about 729 billion in 2025, about four times all ODA',
      value: 685, year: 2024,
      who: 'Migrant workers send; their families receive, with India, Mexico, the Philippines, Egypt, Pakistan and Bangladesh among the biggest receivers.',
      src: [
        ['World Bank blog: remittance flows in 2024', 'https://blogs.worldbank.org/en/peoplemove/in-2024--remittance-flows-to-low--and-middle-income-countries-ar'],
        ['IFAD: remittances reach 729 billion US dollars in 2025', 'https://www.ifad.org/en/w/news/remittances-nearly-doubled-in-a-decade-to-reach-us-729-billion-in-2025-new-ifad-report-finds']
      ]
    },
    {
      id: 'usgiving', n: 'US private giving', kind: 'private',
      what: 'People, family foundations, companies and gifts in wills give to US charities, often with a tax deduction.',
      amount: 'about 617 billion US dollars in 2025 (Giving USA), the first time above 600 billion; about 23 percent went to religion',
      value: 617.2, year: 2025,
      who: 'Mostly individuals give; churches, schools, hospitals, human services and some international charities receive, and most of it stays in the United States.',
      src: [
        ['Giving USA 2026 press release', 'https://givingusa.org/?p=35161'],
        ['The NonProfit Times: 617.2 billion given in 2025', 'https://thenonprofittimes.com/npt_articles/giving-usa-617-2-b-was-given-to-nonprofits-during-2025/']
      ]
    }
  ];

  /* Top 12 donor countries by ODA in 2025, OECD early (preliminary) figures released April 2026.
     [Natural Earth name, billions of US dollars, percent of national income (GNI), year] */
  window.ODA_DONORS = [
    ['Germany', 29.1, 0.56, 2025],
    ['United States of America', 29.0, 0.09, 2025],
    ['United Kingdom', 17.2, 0.43, 2025],
    ['Japan', 16.2, 0.35, 2025],
    ['France', 14.5, 0.42, 2025],
    ['Netherlands', 7.7, 0.58, 2025],
    ['Italy', 7.3, 0.30, 2025],
    ['Canada', 7.2, 0.32, 2025],
    ['Sweden', 6.0, 0.85, 2025],
    ['Norway', 5.7, 1.03, 2025],
    ['Spain', 5.1, 0.27, 2025],
    ['Switzerland', 4.6, 0.46, 2025]
  ];

  window.NGO_COUNTRY = {
    'India': { n: 'about 3.1 million (estimate)', src: ['CBI count reported to the Supreme Court; NGO Darpan portal', 'https://ngodarpan.gov.in/'], note: 'A 2015 government count found about 3.1 million registered societies and trusts, but only a small share sign up on the NGO Darpan portal, so this is a rough estimate.' },
    'United States of America': { n: 'about 2.1 million tax exempt groups, about 1.6 million of them charities', src: ['IRS Data Book 2025', 'https://www.irs.gov/statistics/soi-tax-stats-charities-and-other-tax-exempt-organizations-statistics'], note: 'Charities registered under section 501(c)(3) can receive tax deductible gifts; about 120,000 of them are private foundations.' },
    'Bangladesh': { n: 'about 2,700 to 2,800 foreign funded NGOs', src: ['NGO Affairs Bureau', 'https://ngoab.gov.bd/'], note: 'The NGO Affairs Bureau only covers groups that take foreign money; about 45,000 more local groups are registered with the Department of Social Services.' },
    'Pakistan': { n: 'about 45,000 to 150,000 (estimate)', src: ['ICNL Civic Freedom Monitor: Pakistan', 'https://www.icnl.org/resources/civic-freedom-monitor/pakistan'], note: 'There is no single official count because NGOs register under many different laws, and many small groups are not registered at all.' },
    'United Kingdom': { n: 'about 172,000 charities in England and Wales', src: ['Charity Commission for England and Wales', 'https://www.gov.uk/government/publications/charity-commission-casework-and-registrations-data-2026-to-2027/casework-and-registrations-data-july-to-september-2026'], note: 'The register held 171,885 charities in September 2026; Scotland and Northern Ireland keep their own registers.' },
    'Kenya': { n: 'about 14,000 registered NGOs', src: ['The Star (Kenya), May 2025', 'https://www.the-star.co.ke/news/2025-05-15-only-4000-out-of-14000-ngos-in-kenya-are-compliant-official-says'], note: 'Kenya is moving NGOs to a new Public Benefit Organizations Authority, and officials said only about 4,000 were fully compliant in 2025.' },
    'Nigeria': { n: 'no published total; many thousands (estimate)', src: ['ICNL: Nigeria Philanthropy Law Report', 'https://www.icnl.org/wp-content/uploads/Nigeria-Philanthropy-Law-Report-May-2023.pdf'], note: 'NGOs register as incorporated trustees with the Corporate Affairs Commission, which does not publish a simple count.' },
    'Brazil': { n: 'about 970,000 civil society organizations', src: ['IPEA Mapa das OSCs', 'https://mapaosc.ipea.gov.br/'], note: 'The September 2025 map counted about 972,000, but it also includes some groups that are no longer active.' },
    'Indonesia': { n: 'about 570,000 mass organizations (estimate)', src: ['Ministry of Home Affairs figure cited by University College Cork (2024)', 'https://cora.ucc.ie/bitstreams/28ee06fd-e908-4d57-bfdf-67d6caab31c3/download'], note: 'Indonesia counts all ormas, from religious groups to youth clubs, so the number is much bigger than charities alone.' },
    'China': { n: 'about 880,000 social organizations', src: ['China Daily (2025)', 'https://www.chinadaily.com.cn/a/202507/24/WS68818664a310ad07b5d91a26.html'], note: 'They must register with the Ministry of Civil Affairs and work under government supervision; about 15,000 are officially recognised charities.' },
    'Russia': { n: 'about 222,000 non commercial organizations', src: ['ICNL Civic Freedom Monitor: Russia', 'https://www.icnl.org/resources/civic-freedom-monitor/russia'], note: 'Many groups that get money from abroad are labelled foreign agents or banned as undesirable.' },
    'Canada': { n: 'about 85,000 registered charities', src: ['Canada Revenue Agency: Report on the Charities Program 2025 to 2026', 'https://www.canada.ca/en/revenue-agency/services/charities-giving/charities/about-charities-directorate/report-on-charities-program/report-on-charities-program-2025-2026.html'], note: 'The CRA counted 85,348 registered charities in 2025.' },
    'Australia': { n: 'about 66,000 registered charities', src: ['Australian Charities and Not for profits Commission', 'https://www.acnc.gov.au/tools/reports/acnc-annual-report-2024-25'], note: 'The ACNC registered a record number of new charities in 2024 and 2025.' },
    'South Africa': { n: 'about 295,000 registered nonprofit organizations', src: ['Department of Social Development', 'https://www.gov.za/news/media-statements/social-development-deregisters-over-6000-non-compliant-npos-05-feb-2025'], note: 'More than half did not send their yearly reports, so many face being removed from the register.' },
    'Egypt': { n: 'about 36,000 associations', src: ['ICNL Civic Freedom Monitor: Egypt', 'https://www.icnl.org/resources/civic-freedom-monitor/egypt'], note: 'They register with the Ministry of Social Solidarity, and foreign grants need government approval.' },
    'Ethiopia': { n: 'more than 5,000 civil society organizations', src: ['ReliefWeb: Ethiopia Humanitarian Fund update (2025)', 'https://reliefweb.int/report/ethiopia/ethiopia-ehf-partner-diversification-update-2021-2025-27th-november-2025'], note: 'The Authority for Civil Society Organizations shut down about 1,500 groups in 2024 for not reporting.' },
    'Uganda': { n: 'about 5,000 to 7,000 (estimate)', src: ['ICNL Civic Freedom Monitor: Uganda', 'https://www.icnl.org/resources/civic-freedom-monitor/uganda'], note: 'The number fell from about 14,000 after a 2019 check found most permits had run out.' },
    'Nepal': { n: 'about 60,000 affiliated, about 10,000 active', src: ['Kantipur (2026)', 'https://ekantipur.com/news/2026/08/05/en/60000-ngos-affiliated-with-social-welfare-council-only-10000-active-18-31.html'], note: 'NGOs affiliate with the Social Welfare Council, but most are no longer active.' },
    'Turkey': { n: 'about 102,000 associations', src: ['Daily Sabah, Interior Ministry data (2026)', 'https://www.dailysabah.com/turkiye/odd-names-stand-out-as-turkiye-counts-over-100000-associations/news'], note: 'There are also about 6,000 foundations (vakif), an old form of endowment like the waqf.' },
    'Germany': { n: 'about 600,000 registered associations (estimate)', src: ['ZiviZ civil society survey', 'https://www.ziviz.de/'], note: 'Most are local clubs for sport, culture and neighbourhood help, called eingetragene Vereine.' },
    'France': { n: 'about 1.3 to 1.5 million associations (estimate)', src: ['INJEP: les chiffres cles de la vie associative', 'https://injep.fr/'], note: 'Anyone can start an association under a 1901 law, so France has a very large number.' },
    'Japan': { n: 'about 50,000 NPO corporations (estimate)', src: ['Cabinet Office NPO portal', 'https://www.npo-homepage.go.jp/'], note: 'A 1998 law made it easier to start NPOs after volunteers helped so much in the 1995 Kobe earthquake.' },
    'Italy': { n: 'about 368,000 non profit institutions', src: ['ISTAT: Struttura e profili del settore non profit, 2023', 'https://www.istat.it/comunicato-stampa/struttura-e-profili-del-settore-non-profit-anno-2023/'], note: 'At the end of 2023 they employed about 949,000 people.' },
    'Saudi Arabia': { n: 'about 7,000 to 7,800 nonprofit organizations', src: ['Arab News on the National Center for Non Profit Sector', 'https://www.arabnews.com/node/2649855'], note: 'The number grew from about 1,700 in 2017 under the Vision 2030 plan.' },
    'Malaysia': { n: 'about 200,000 registered societies, including about 96,000 NGOs', src: ['New Straits Times (2024)', 'https://www.nst.com.my/amp/news/nation/2024/05/1055959/95694-ngos-registered-malaysia-excluding-political-ngos'], note: 'All societies, from clubs to political parties, register with the Registrar of Societies.' }
  };

  window.NGOS = [
    { id: 'brac', n: 'BRAC', hq: 'Dhaka', country: 'Bangladesh', lat: 23.78, lon: 90.41, founded: 1972, founders: 'Sir Fazle Hasan Abed', field: 'development', budget: 'about 1.1 billion US dollars of income for the whole BRAC group (2023, estimate); it also gave about 5.9 billion US dollars of small loans in 2024', budgetV: 1.15, funders: 'its own social businesses and microfinance, plus governments (UK, Canada, Australia), foundations and the public', partners: ['UNICEF', 'UNHCR', 'WFP', 'gates'], works: 'Bangladesh and about 15 countries in Asia and Africa', story: 'Started to help refugees returning after the 1971 war, BRAC grew into one of the largest NGOs in the world by staff, running schools, clinics and small loans.' },
    { id: 'grameen', n: 'Grameen Bank', hq: 'Dhaka', country: 'Bangladesh', lat: 23.78, lon: 90.37, founded: 1983, founders: 'Muhammad Yunus', field: 'development', budget: 'it is a bank, not a charity: it had lent about 41 billion US dollars in total to about 10.8 million borrowers by December 2025', budgetV: null, funders: 'mostly owned by its borrowers, who are almost all women; it lends out savings and repayments', partners: [], works: 'Bangladesh, with copies of its model in many countries', story: 'Muhammad Yunus began lending small sums to poor village women in 1976, and it became a bank in 1983; he and the bank shared the 2006 Nobel Peace Prize.' },
    { id: 'asa', n: 'ASA', hq: 'Dhaka', country: 'Bangladesh', lat: 23.76, lon: 90.37, founded: 1978, founders: 'Md. Shafiqual Haque Choudhury', field: 'development', budget: 'lends billions of US dollars a year in small loans; an exact yearly figure is not confirmed here', budgetV: null, funders: 'interest on its loans and members savings, after early help from donors', partners: ['grameen'], works: 'Bangladesh, plus ASA International in Asia and Africa', story: 'ASA began as a rural rights group and switched to small loans in the 1990s, building a simple low cost model that many lenders copied.' },
    { id: 'irw', n: 'Islamic Relief Worldwide', hq: 'Birmingham', country: 'United Kingdom', lat: 52.48, lon: -1.89, founded: 1984, founders: 'Dr Hany El Banna and fellow students and volunteers', field: 'faith based', budget: 'about 276 million British pounds, roughly 350 million US dollars (2024)', budgetV: 0.35, funders: 'mostly the public, especially zakat and sadaqah from Muslims, plus UN agencies and governments', partners: ['UNHCR', 'WFP', 'UNICEF'], works: 'more than 40 countries in Asia, Africa and the Middle East', story: 'Started in Birmingham with a 20 pence donation to help famine victims in Sudan, it is now one of the largest Muslim charities in the world.' },
    { id: 'muslimaid', n: 'Muslim Aid', hq: 'London', country: 'United Kingdom', lat: 51.52, lon: -0.07, founded: 1985, founders: 'a group of British Muslim leaders including Yusuf Islam', field: 'faith based', budget: 'about 24 million British pounds, roughly 30 million US dollars (2024)', budgetV: 0.03, funders: 'mostly the public, including zakat and sadaqah', partners: ['irw', 'UNHCR'], works: 'about 20 countries in Asia, Africa and the Middle East', story: 'Founded in London to respond to famine in Africa, it now runs emergency help, water projects and orphan care.' },
    { id: 'humanappeal', n: 'Human Appeal', hq: 'Manchester', country: 'United Kingdom', lat: 53.39, lon: -2.21, founded: 1991, founders: 'a group of British Muslim volunteers', field: 'faith based', budget: 'about 90 million British pounds, roughly 115 million US dollars (2024)', budgetV: 0.115, funders: 'mostly the public, including zakat, sadaqah and waqf gifts', partners: ['UNHCR', 'WFP'], works: 'more than 25 countries, including Palestine, Syria, Yemen and Pakistan', story: 'Started in Manchester in 1991, it grew quickly during the wars in Syria and Gaza and in 2026 launched a waqf fund.' },
    { id: 'qatarcharity', n: 'Qatar Charity', hq: 'Doha', country: 'Qatar', lat: 25.29, lon: 51.53, founded: 1992, founders: 'a group of Qatari volunteers', field: 'faith based', budget: 'projects worth about 1.57 billion Qatari riyals, roughly 430 million US dollars (2024)', budgetV: 0.43, funders: 'people in Qatar giving zakat and sadaqah, companies and the state', partners: ['UNHCR', 'UNICEF', 'WFP'], works: 'about 70 countries in Asia, Africa and the Middle East', story: 'Grew from local charity committees into one of the biggest Gulf NGOs, sponsoring more than 200,000 orphans and others.' },
    { id: 'edhi', n: 'Edhi Foundation', hq: 'Karachi', country: 'Pakistan', lat: 24.86, lon: 67.01, founded: 1951, founders: 'Abdul Sattar Edhi, later with Bilquis Edhi', field: 'health', budget: 'about 3 to 4 billion Pakistani rupees, roughly 11 to 14 million US dollars a year (estimate)', budgetV: 0.012, funders: 'ordinary Pakistanis; it refuses money from governments', partners: [], works: 'Pakistan', story: 'Abdul Sattar Edhi opened a small free clinic in Karachi in 1951 and built one of the largest volunteer ambulance services in the world.' },
    { id: 'akhuwat', n: 'Akhuwat', hq: 'Lahore', country: 'Pakistan', lat: 31.52, lon: 74.36, founded: 2001, founders: 'Dr Muhammad Amjad Saqib', field: 'development', budget: 'has given interest free loans to about 4 million families; the yearly amount is not confirmed here', budgetV: null, funders: 'donations from Pakistanis at home and abroad, often given back by past borrowers, plus government schemes it runs', partners: [], works: 'Pakistan', story: 'Began with one interest free loan of 10,000 rupees in 2001, based on the Islamic idea of brotherhood (mawakhat), and lends through mosques and churches.' },
    { id: 'akdn', n: 'Aga Khan Development Network', hq: 'Geneva', country: 'Switzerland', lat: 46.20, lon: 6.15, founded: 1967, founders: 'His Highness the Aga Khan IV (Prince Karim)', field: 'development', budget: 'about 1 billion US dollars a year on non profit development work (estimate)', budgetV: 1.0, funders: 'the Aga Khan, the Ismaili Muslim community, governments and profits from its own companies', partners: ['UNICEF', 'gates'], works: 'about 30 countries, mostly in Asia, Africa and the Middle East', story: 'The Aga Khan Foundation started in 1967, and the network grew to run hospitals, universities and schools; it is now led by the Aga Khan V.' },
    { id: 'icrc', n: 'International Committee of the Red Cross (ICRC)', hq: 'Geneva', country: 'Switzerland', lat: 46.23, lon: 6.14, founded: 1863, founders: 'Henry Dunant, Gustave Moynier and three others', field: 'disaster', budget: 'spent about 1.9 billion Swiss francs, roughly 2.2 billion US dollars (2024); its 2026 budget was cut to 1.8 billion francs', budgetV: 2.2, funders: 'mostly governments, with the United States, Germany, the EU and the UK among the biggest', partners: ['ifrc', 'kizilay'], works: 'more than 90 countries, mostly places with war', story: 'Henry Dunant saw wounded soldiers left to die after a battle in 1859 and pushed for a neutral group to help them, which led to the Geneva Conventions.' },
    { id: 'ifrc', n: 'International Federation of Red Cross and Red Crescent Societies (IFRC)', hq: 'Geneva', country: 'Switzerland', lat: 46.23, lon: 6.14, founded: 1919, founders: 'Henry Davison and five national Red Cross societies', field: 'disaster', budget: 'roughly 400 to 500 million Swiss francs a year (estimate)', budgetV: 0.5, funders: 'governments, national Red Cross and Red Crescent societies, and the public', partners: ['icrc', 'kizilay', 'UNHCR', 'WFP'], works: 'links 191 national societies worldwide', story: 'Created after the First World War so national Red Cross groups could help each other in peacetime disasters like floods and earthquakes.' },
    { id: 'kizilay', n: 'Turkish Red Crescent (Kizilay)', hq: 'Ankara', country: 'Turkey', lat: 39.93, lon: 32.86, founded: 1868, founders: 'Dr Marko Pasha and Ottoman doctors', field: 'disaster', budget: 'not published as one simple yearly total in US dollars', budgetV: null, funders: 'the Turkish public, its own companies and the government', partners: ['ifrc', 'icrc', 'UNHCR', 'WFP'], works: 'Turkey, Syria and many other countries', story: 'One of the oldest Red Crescent societies, it began as an Ottoman society for wounded soldiers; the red crescent symbol was first used by Ottoman medics in the 1870s.' },
    { id: 'msf', n: 'Doctors Without Borders (MSF)', hq: 'Geneva', country: 'Switzerland', lat: 46.21, lon: 6.14, founded: 1971, founders: 'Bernard Kouchner and a group of French doctors and journalists', field: 'health', budget: 'a little over 2 billion euros, roughly 2.2 billion US dollars (2024)', budgetV: 2.2, funders: 'about 98 percent from private donors, so it can stay independent of governments', partners: ['mdm'], works: 'about 75 countries', story: 'Founded in Paris by doctors who had worked in the Biafra war and wanted to speak out, it won the Nobel Peace Prize in 1999.' },
    { id: 'save', n: 'Save the Children', hq: 'London', country: 'United Kingdom', lat: 51.52, lon: -0.10, founded: 1919, founders: 'Eglantyne Jebb and Dorothy Buxton', field: 'children', budget: 'Save the Children International had about 1.1 billion British pounds, roughly 1.4 billion US dollars (2024); the whole movement is larger', budgetV: 1.4, funders: 'governments, the UN, the public and foundations', partners: ['UNICEF', 'WFP', 'UNHCR'], works: 'more than 100 countries', story: 'Two sisters started it in London to feed starving children in Europe after the First World War, and Eglantyne Jebb wrote an early declaration of child rights.' },
    { id: 'oxfam', n: 'Oxfam', hq: 'Nairobi', country: 'Kenya', lat: -1.29, lon: 36.82, founded: 1942, founders: 'the Oxford Committee for Famine Relief, including Canon Theodore Milford', field: 'development', budget: 'about 1 billion euros a year across its 21 member groups (estimate); Oxfam GB alone had about 339 million British pounds (2024 to 25)', budgetV: 1.0, funders: 'the public, charity shops, governments and the EU', partners: ['UNHCR', 'WFP'], works: 'more than 70 countries', story: 'Started in Oxford to send food to starving people in Greece during the Second World War, it moved its international office to Nairobi in 2017.' },
    { id: 'care', n: 'CARE', hq: 'Geneva', country: 'Switzerland', lat: 46.21, lon: 6.14, founded: 1945, founders: '22 American aid groups, led by Arthur Ringland and Lincoln Clark', field: 'development', budget: 'about 900 million US dollars for CARE USA alone (2024); the whole confederation is larger', budgetV: 0.9, funders: 'governments, the UN, the public and companies', partners: ['WFP', 'UNHCR'], works: 'more than 100 countries', story: 'It began by sending CARE Packages of food to hungry families in Europe after the Second World War, and the word care package came from it.' },
    { id: 'worldvision', n: 'World Vision', hq: 'London', country: 'United Kingdom', lat: 51.55, lon: -0.48, founded: 1950, founders: 'Bob Pierce', field: 'children', budget: 'about 2.6 to 3.3 billion US dollars (2024), depending on what is counted', budgetV: 3.0, funders: 'mostly the public through child sponsorship, plus governments and food aid', partners: ['WFP', 'UNICEF', 'UNHCR'], works: 'nearly 100 countries', story: 'An American preacher started it to help orphans after the Korean War; it is a Christian charity best known for child sponsorship.' },
    { id: 'unicef', n: 'UNICEF (a UN agency, not an NGO)', hq: 'New York', country: 'United States of America', lat: 40.75, lon: -73.97, founded: 1946, founders: 'the UN General Assembly, led by Ludwik Rajchman', field: 'children', budget: 'about 8.1 billion US dollars (2025)', budgetV: 8.1, funders: 'governments, plus the public and companies through national committees', partners: ['WFP', 'UNHCR', 'save', 'gates', 'rotary'], works: 'more than 190 countries and territories', story: 'Set up to give food and health care to children after the Second World War, it became permanent in 1953 and won the Nobel Peace Prize in 1965.' },
    { id: 'amnesty', n: 'Amnesty International', hq: 'London', country: 'United Kingdom', lat: 51.53, lon: -0.10, founded: 1961, founders: 'Peter Benenson', field: 'rights', budget: 'about 370 million euros, roughly 400 million US dollars (2023)', budgetV: 0.4, funders: 'members and the public; it takes no government money for its research', partners: ['hrw'], works: 'members in more than 150 countries', story: 'A London lawyer wrote a newspaper article about forgotten prisoners in 1961; letters poured in and it won the Nobel Peace Prize in 1977.' },
    { id: 'hrw', n: 'Human Rights Watch', hq: 'New York', country: 'United States of America', lat: 40.75, lon: -73.99, founded: 1978, founders: 'Robert L. Bernstein, with Aryeh Neier and Jeri Laber', field: 'rights', budget: 'roughly 100 million US dollars a year (estimate)', budgetV: 0.1, funders: 'private donors and foundations; it takes no government money', partners: ['amnesty'], works: 'researches about 100 countries', story: 'It began as Helsinki Watch to check whether the Soviet Union kept its human rights promises, and later covered the whole world.' },
    { id: 'greenpeace', n: 'Greenpeace', hq: 'Amsterdam', country: 'Netherlands', lat: 52.38, lon: 4.90, founded: 1971, founders: 'Irving and Dorothy Stowe, Jim Bohlen and other activists', field: 'environment', budget: 'roughly 400 million euros a year across the network (estimate)', budgetV: 0.43, funders: 'individual supporters; it takes no money from governments or companies', partners: [], works: 'offices in more than 55 countries', story: 'A small boat sailed from Vancouver to protest a nuclear bomb test in Alaska in 1971, and the group grew into a global campaign network.' },
    { id: 'wwf', n: 'WWF (World Wide Fund for Nature)', hq: 'Gland', country: 'Switzerland', lat: 46.42, lon: 6.27, founded: 1961, founders: 'Julian Huxley, Peter Scott, Max Nicholson, Victor Stolan and Guy Mountfort', field: 'environment', budget: 'about 1.17 billion euros, roughly 1.3 billion US dollars (2025)', budgetV: 1.3, funders: 'the public, governments, foundations and companies', partners: [], works: 'more than 100 countries', story: 'Scientists set it up to raise money to protect wild animals and places; its panda logo was drawn by Peter Scott.' },
    { id: 'gates', n: 'Gates Foundation', hq: 'Seattle', country: 'United States of America', lat: 47.62, lon: -122.35, founded: 2000, founders: 'Bill Gates and Melinda French Gates', field: 'health', budget: 'a budget of about 9 billion US dollars (2026), up from about 8.7 billion in 2025', budgetV: 9.0, funders: 'the fortune of Bill Gates and gifts from Warren Buffett', partners: ['UNICEF', 'WFP', 'rotary', 'brac'], works: 'worldwide, mostly Africa, South Asia and the United States', story: 'It became the largest private foundation in the world, fighting polio, malaria and child deaths, and plans to spend nearly all its money and close by 2045.' },
    { id: 'wellcome', n: 'Wellcome Trust', hq: 'London', country: 'United Kingdom', lat: 51.53, lon: -0.13, founded: 1936, founders: 'set up by the will of Sir Henry Wellcome', field: 'health', budget: 'about 1.9 billion British pounds, roughly 2.4 billion US dollars of charitable spending (2024 to 25)', budgetV: 2.4, funders: 'income from its own investments of about 40 billion British pounds', partners: ['gates'], works: 'funds science worldwide, with research centres in Africa and Asia', story: 'A medicine maker left his company to a trust for medical research, and it became one of the biggest science funders in the world.' },
    { id: 'rotary', n: 'Rotary International', hq: 'Evanston', country: 'United States of America', lat: 42.05, lon: -87.68, founded: 1905, founders: 'Paul Harris', field: 'health', budget: 'several hundred million US dollars a year through The Rotary Foundation (estimate)', budgetV: 0.4, funders: 'its 1.2 million members, plus matching money from the Gates Foundation for polio', partners: ['UNICEF', 'gates'], works: 'clubs in more than 200 countries and areas', story: 'A Chicago lawyer started a club for business people in 1905; since 1985 Rotary has led the fight to end polio worldwide.' },
    { id: 'caritas', n: 'Caritas Internationalis', hq: 'Vatican City', country: 'Vatican', lat: 41.90, lon: 12.45, founded: 1951, founders: 'Catholic bishops; the first Caritas was started by Lorenz Werthmann in Germany in 1897', field: 'faith based', budget: 'a network of about 160 Catholic groups that together spend billions of US dollars; no single total is published', budgetV: null, funders: 'Catholic churchgoers, governments and the EU', partners: ['crs', 'UNHCR', 'WFP'], works: 'more than 200 countries and territories', story: 'Catholic charities from many countries joined together in Rome in 1951 to help the poor and people hit by war and disaster.' },
    { id: 'crs', n: 'Catholic Relief Services', hq: 'Baltimore', country: 'United States of America', lat: 39.29, lon: -76.61, founded: 1943, founders: 'the Catholic bishops of the United States', field: 'faith based', budget: 'about 1.3 billion US dollars (2024), before the 2025 US aid cuts', budgetV: 1.3, funders: 'the US government (a big share until 2025), Catholic churchgoers and foundations', partners: ['caritas', 'WFP', 'UNICEF'], works: 'more than 100 countries', story: 'Started to help war refugees in Europe during the Second World War, it is the overseas aid group of the US Catholic Church and a member of Caritas.' },
    { id: 'habitat', n: 'Habitat for Humanity', hq: 'Atlanta', country: 'United States of America', lat: 33.75, lon: -84.39, founded: 1976, founders: 'Millard and Linda Fuller', field: 'development', budget: 'about 362 million US dollars for Habitat for Humanity International (year to June 2024); local Habitat groups raise more', budgetV: 0.36, funders: 'the public, churches, companies and volunteers', partners: [], works: 'more than 70 countries', story: 'Began in Americus, Georgia, where volunteers built simple homes with families; former US President Jimmy Carter helped build homes for decades.' },
    { id: 'mercycorps', n: 'Mercy Corps', hq: 'Portland', country: 'United States of America', lat: 45.52, lon: -122.68, founded: 1979, founders: 'Dan O Neill and Ells Culver', field: 'development', budget: 'about 660 million US dollars (year to June 2024)', budgetV: 0.66, funders: 'governments (a big share was from the US before 2025), the UN and the public', partners: ['WFP', 'UNHCR'], works: 'more than 40 countries', story: 'It began as the Save the Refugees Fund to help Cambodian refugees fleeing famine and war.' },
    { id: 'irc', n: 'International Rescue Committee', hq: 'New York', country: 'United States of America', lat: 40.75, lon: -73.97, founded: 1933, founders: 'started at the suggestion of Albert Einstein', field: 'refugees', budget: 'about 1.6 billion US dollars (year to September 2024)', budgetV: 1.6, funders: 'governments, the UN, foundations and the public', partners: ['UNHCR', 'UNICEF', 'WFP'], works: 'more than 40 countries and about 20 US cities', story: 'Founded to help people escaping Nazi Germany, it now helps refugees and people in war zones restart their lives.' },
    { id: 'plan', n: 'Plan International', hq: 'Woking', country: 'United Kingdom', lat: 51.32, lon: -0.56, founded: 1937, founders: 'John Langdon Davies and Eric Muggeridge', field: 'children', budget: 'about 1 billion euros, roughly 1.1 billion US dollars (2024)', budgetV: 1.1, funders: 'child sponsors, governments and the EU', partners: ['UNICEF', 'save'], works: 'more than 80 countries', story: 'Started as Foster Parents Plan for Children in Spain during the Spanish Civil War, it now focuses on the rights of girls.' },
    { id: 'waterorg', n: 'Water.org', hq: 'Kansas City', country: 'United States of America', lat: 39.10, lon: -94.58, founded: 2009, founders: 'Gary White and Matt Damon', field: 'development', budget: 'about 30 million US dollars (2024)', budgetV: 0.03, funders: 'the public, foundations and companies', partners: ['brac', 'asa'], works: 'about 10 countries in Asia, Africa and Latin America', story: 'An engineer and a film star joined their water charities; it helps families get small loans to pay for taps and toilets.' },
    { id: 'charitywater', n: 'charity: water', hq: 'New York', country: 'United States of America', lat: 40.72, lon: -74.00, founded: 2006, founders: 'Scott Harrison', field: 'development', budget: 'about 95 million US dollars (2024, from tax filings)', budgetV: 0.095, funders: 'the public, with private donors paying all office costs so public gifts go to water projects', partners: [], works: 'about 30 countries in Africa and Asia', story: 'A former nightclub promoter started it after seeing people drink dirty water in Liberia, raising money through birthday fundraisers.' },
    { id: 'directrelief', n: 'Direct Relief', hq: 'Santa Barbara', country: 'United States of America', lat: 34.42, lon: -119.70, founded: 1948, founders: 'William Zimdin', field: 'health', budget: 'about 2.4 billion US dollars (2024), mostly donated medicines valued at wholesale price', budgetV: 2.38, funders: 'drug companies giving medicines, plus the public and companies', partners: ['UNICEF'], works: 'the United States and about 80 other countries', story: 'An Estonian immigrant started it to send relief to Europe after the Second World War; it now ships medicines to clinics and disaster zones.' },
    { id: 'mdm', n: 'Doctors of the World (Medecins du Monde)', hq: 'Paris', country: 'France', lat: 48.88, lon: 2.36, founded: 1980, founders: 'Bernard Kouchner and other doctors who left MSF', field: 'health', budget: 'more than 100 million euros a year (rough estimate)', budgetV: 0.12, funders: 'the public, governments and the EU', partners: ['msf'], works: 'about 30 countries, including clinics in France', story: 'Some MSF doctors left to start it after a rescue boat mission for Vietnamese boat people; it helps people shut out of health care.' },
    { id: 'heifer', n: 'Heifer International', hq: 'Little Rock', country: 'United States of America', lat: 34.75, lon: -92.27, founded: 1944, founders: 'Dan West', field: 'food', budget: 'about 186 million US dollars of spending (year to June 2025)', budgetV: 0.19, funders: 'the public, foundations and companies', partners: [], works: 'about 20 countries in Africa, Asia and the Americas', story: 'A farmer who gave milk to hungry children in the Spanish Civil War thought, give a cow, not a cup; families pass on the first baby animal to a neighbour.' },
    { id: 'sos', n: 'SOS Children\'s Villages', hq: 'Innsbruck', country: 'Austria', lat: 47.27, lon: 11.40, founded: 1949, founders: 'Hermann Gmeiner', field: 'children', budget: 'about 1.3 billion euros a year across the federation (rough estimate)', budgetV: 1.4, funders: 'the public, child sponsors and governments', partners: ['UNICEF'], works: 'more than 130 countries', story: 'Started in Imst, Austria, to give war orphans a family home with a house mother and brothers and sisters.' },
    { id: 'khalsaaid', n: 'Khalsa Aid', hq: 'Slough', country: 'United Kingdom', lat: 51.51, lon: -0.59, founded: 1999, founders: 'Ravinder (Ravi) Singh', field: 'faith based', budget: 'about 3.8 million British pounds, roughly 5 million US dollars (year to March 2024)', budgetV: 0.005, funders: 'the public, especially the Sikh community', partners: [], works: 'disasters worldwide, including India, Turkey, Syria and Ukraine', story: 'Based on the Sikh idea of serving all people, it started by helping refugees in Kosovo in 1999.' },
    { id: 'tzuchi', n: 'Tzu Chi Foundation', hq: 'Hualien', country: 'Taiwan', lat: 23.99, lon: 121.60, founded: 1966, founders: 'Dharma Master Cheng Yen', field: 'faith based', budget: 'not published as one global total; it runs hospitals and disaster relief in many countries', budgetV: null, funders: 'millions of members and volunteers, many giving small amounts', partners: [], works: 'Taiwan and more than 130 countries and regions', story: 'A Buddhist nun asked 30 housewives to save 50 cents a day in bamboo banks to help the poor, and it grew into a huge volunteer movement.' },
    { id: 'akshayapatra', n: 'Akshaya Patra Foundation', hq: 'Bengaluru', country: 'India', lat: 13.01, lon: 77.55, founded: 2000, founders: 'Madhu Pandit Dasa, with Mohandas Pai and others', field: 'food', budget: 'about 756 crore rupees, roughly 90 million US dollars a year (estimate)', budgetV: 0.09, funders: 'Indian government school meal money, companies and the public', partners: [], works: 'India', story: 'Started by an ISKCON temple serving lunch to 1,500 children in Bengaluru, it now cooks school lunches for about 2 million children a day.' },
    { id: 'pratham', n: 'Pratham', hq: 'Mumbai', country: 'India', lat: 19.08, lon: 72.88, founded: 1995, founders: 'Madhav Chavan and Farida Lambay', field: 'education', budget: 'about 284 crore rupees, roughly 34 million US dollars (2024, estimate)', budgetV: 0.034, funders: 'foundations, companies, the public and Indians abroad', partners: ['UNICEF'], works: 'India, with its methods used in parts of Africa', story: 'Began teaching children in Mumbai slums with UNICEF support, and its ASER survey tests whether Indian children can really read and do sums.' }
  ];
})();
