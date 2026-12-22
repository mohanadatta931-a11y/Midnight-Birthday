export interface MemoryPhoto {
  id: string;
  src: string;
}

export interface BirthdayConfig {
  recipientName: string;
  senderName: string;
  age: number;
  birthDate: string; // YYYY-MM-DD
  dateLabel: string;
  heroTitle: string;
  heroSub: string;
  portraitSrc: string;
  track: {
    title: string;
    artist: string;
    src: string;
  };
  letter: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    signature: string;
  };
  memories: MemoryPhoto[];
  cake: {
    eyebrow: string;
    title: string;
    hint: string;
    candleCount: number;
    surpriseTitle: string;
    surpriseText: string;
    surprisePhoto: string;
    surpriseFooter: string;
  };
  video: {
    eyebrow: string;
    title: string;
    subtitle: string;
    src: string;
    poster: string;
  };
  closing: {
    line1: string;
    line2: string;
    signature: string;
  };
}

/**
 * عدّل بيانات كل عميل من الملف ده بس.
 */
export const BIRTHDAY_CONFIG: BirthdayConfig = {
  recipientName: 'سارة',
  senderName: 'يوسف',
  age: 24,
  birthDate: '2002-12-22',
  dateLabel: '٢٢ ديسمبر',
  heroTitle: 'كل سنة وإنتي طيبة يا حبيبتي',
  heroSub:
    'عملتلك صفحة صغيرة كده تفضلي تفتكري بيها اليوم ده… وكل ما وحشك كلامي أو صورنا افتحيها.',
  portraitSrc: './assets/images/hero-birthday.jpg',
  track: {
    title: 'أغنيتنا',
    artist: 'شغّليها وإنتي بتكمّلي',
    src: './assets/music/song.mp3',
  },
  letter: {
    eyebrow: 'كلام من قلبي',
    title: 'رسالة ليكي',
    paragraphs: [
      'كل سنة وإنتي طيبة يا أحلى نعمة في حياتي، وكل سنة وإنتي منوّرة دنيتي بوجودك وضحكتك.',
      'من يوم ما بقيتي في حياتي وأنا حاسس إن الدنيا هديت وبقى ليها معنى تاني. وجودك جنبي بيخلّيني مطمّن وبيفرّح قلبي على أبسط تفاصيل بيننا.',
      'في عيد ميلادك النهارده بدعيلك من قلبي إن سنتك الجديدة تكون شبهك… دافية وهادية ومليانة خير ونجاح وراحة بال، وإن كل حلم في نفسك ربنا يقربهولك.',
      'ويا رب السنة الجاية نكون في بيتنا وبنحتفل بيكي وإحنا سوا دايماً… بحبك أوي وربنا يخليكي ليا.',
    ],
    signature: 'يوسف',
  },
  memories: [
    { id: 'm1', src: './assets/images/1.jpg' },
    { id: 'm2', src: './assets/images/2.jpg' },
    { id: 'm3', src: './assets/images/3.jpg' },
    { id: 'm4', src: './assets/images/4.jpg' },
    { id: 'm5', src: './assets/images/5.jpg' },
    { id: 'm6', src: './assets/images/6.jpg' },
  ],
  cake: {
    eyebrow: 'أهم لحظة في اليوم',
    title: 'اتمني أمنية واطفي الشمع',
    hint: 'اضغطي على كل شمعة… أو على الزرار تحت',
    candleCount: 3,
    surpriseTitle: 'كل سنة وإنتي معايا',
    surpriseText:
      'يارب السنة دي تيجي عليكي بالخير كله، وكل حاجة نفسك فيها تحصل بأحسن شكل. ومفاجأتك الحقيقية جاهزة ومستنياكي النهارده لما نتقابل.',
    surprisePhoto: './assets/images/3.jpg',
    surpriseFooter: 'متنسيش تضحكي النهارده كتير',
  },
  video: {
    eyebrow: 'فيديو لليوم',
    title: 'لحظاتنا في دقايق صغيرة',
    subtitle: 'الموسيقى بتقف تلقائي أول ما تشغّلي الفيديو',
    src: './assets/videos/birthday-video.mp4',
    poster: './assets/images/2.jpg',
  },
  closing: {
    line1: 'كل سنة وإنتي أحلى حاجة في حياتي.',
    line2: 'ويا رب أفضل دايماً جنبك وأحتفل بيكي كل سنة.',
    signature: 'يوسف',
  },
};
