import HeroSection from './components/HeroSection';
import ContentCard from './components/ContentCard';
import Navigation from './components/Navigation';
import TimeTravelKit from './components/TimeTravelKit';

export const historySections = [
  {
    id: 'fashion',
    title: 'ՆՈՐԱՁԵՎՈՒԹՅՈՒՆ',
    subtitle: 'Փարիզյան Շքեղություն',
    text: '19-րդ դարում նորաձևության կենտրոններ դարձան Փարիզն ու Լոնդոնը։ Վերնախավը կրում էր թանկարժեք գործվածքներ և կեղծամներ, իսկ կանայք՝ լայն շրջազգեստներ (Կրինոլին)։',
    highlight: 'Գիտեի՞ք որ. Կանայք հաճախ ուշաթափվում էին կորսետների պատճառով։',
    icon: 'Scissors',
    color: 'from-purple-900 to-indigo-900',
    image: null
  },
  {
    id: 'science',
    title: 'ԳԻՏԱԿԱՆ ԹՌԻՉՔ',
    subtitle: 'Մորզե և Ֆարադեյ',
    text: '1837թ. Սեմյուել Մորզեն ստեղծեց հեռագրասարքը՝ աշխարհի առաջին «ինտերնետը»։ Մարդիկ առաջին անգամ կարողացան հաղորդագրություն ուղարկել վայրկյանների ընթացքում։',
    highlight: 'Մինչև հեռագիրը, նամակը Լոնդոնից Փարիզ հասնում էր 3 օրում։',
    icon: 'Zap',
    color: 'from-amber-800 to-yellow-900',
    image: null
  },
  {
    id: 'city',
    title: 'ՔԱՂԱՔԱՅԻՆ ԿՅԱՆՔ',
    subtitle: 'Լույս և Շարժում',
    text: 'Քաղաքները հսկայական դարձան։ Գործարկվեց առաջին հանրային տրանսպորտը՝ «Օմնիբուսը»։ Փողոցներում հայտնվեցին գազային լապտերներ, ինչը գիշերային կյանքը դարձրեց անվտանգ։',
    highlight: 'Լոնդոնում 1863թ. բացվեց աշխարհի առաջին մետրոն։',
    icon: 'Building2',
    color: 'from-slate-800 to-gray-900',
    image: null
  },
  {
    id: 'lifestyle',
    title: 'ՍՆՈՒՆԴ ԵՎ ԿԵՆՑԱՂ',
    subtitle: 'Կարտոֆիլի Հեղափոխություն',
    text: 'Կարտոֆիլը դարձավ աղքատների «երկրորդ հացը» և փրկեց Եվրոպան սովից։ Սեղանին հայտնվեցին նաև թեյ և սուրճ, որոնք բերվում էին գաղութներից։',
    highlight: 'Աղքատների հիմնական սնունդը հացն ու կարտոֆիլն էին։',
    icon: 'Coffee',
    color: 'from-orange-900 to-red-900',
    image: null
  },
  {
    id: 'education',
    title: 'ԿՐԹՈՒԹՅՈՒՆ',
    subtitle: 'Դպրոցը՝ Բոլորի Համար',
    text: 'Պրուսիայում և Շվեդիայում առաջին անգամ ներդրվեց պարտադիր տարրական կրթությունը։ Համալսարանները դարձան գիտության, այլ ոչ թե կրոնի կենտրոններ։',
    highlight: 'Գրագիտությունը դարձավ անհրաժեշտություն՝ գործարանում աշխատելու համար։',
    icon: 'BookOpen',
    color: 'from-blue-900 to-cyan-900',
    image: null
  },
  {
    id: 'social',
    title: 'ՀԱՍԱՐԱԿՈՒԹՅՈՒՆ',
    subtitle: 'Մտավորականության Ծնունդը',
    text: 'Ձևավորվեց նոր հասարակական խավ՝ Մտավորականություն (ինժեներներ, բժիշկներ, փաստաբաններ)։ Նրանք իրենց գիտելիքով և աշխատանքով սկսեցին մեծ դեր խաղալ հասարակական կյանքում՝ կամաց-կամաց դուրս մղելով ազնվականությանը։',
    highlight: 'Հենց այս ժամանակաշրջանում էլ ձևավորվեց «Միջին խավ» հասկացությունը։',
    icon: 'Users',
    color: 'from-cyan-900 via-sky-900 to-blue-900',
    image: null
  }
];

function App() {
  return (
    <div className="font-sans text-gray-200">
      <Navigation />
      <HeroSection />
      <main className="flex flex-col gap-0">
        {historySections.map((section, index) => (
          <ContentCard key={section.id} data={section} index={index} />
        ))}
      </main>
      <TimeTravelKit />
      <footer className="py-20 text-center text-white/20 font-serif border-t border-white/5 bg-[#050505]">
        <p>© 2026 ՆՈՐ ԴԱՐԵՐ | Midnight Museum Collection</p>
      </footer>
    </div>
  );
}

export default App;
