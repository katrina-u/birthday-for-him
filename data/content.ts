// =============================================================
// ALL TEXT, DATES, PHOTOS, AND MUSIC ARE CONFIGURED FROM THIS FILE ONLY.
// Change the values below to personalize the website.
// See README.md for the full guide.
// =============================================================

export type Photo = {
  /** Path to a photo file inside /public, e.g. "/photos/1.jpg". Leave "" if there's no photo yet. */
  src: string;
  alt: string;
  caption: string;
};

export type TimelineEvent = {
  date: string;
  description: string;
};

export const content = {
  // --- Identity ---
  partnerName: "Kyle",
  senderName: "Katrina",
  age: "23",
  birthdayDate: "December 29, 2003",
  relationshipStartDate: "September 16, 2026",
  /**
   * The anniversary date in ISO format "YYYY-MM-DD", used to compute the
   * live "days together" counter automatically and in real time.
   * Leave "" if you don't want to show this counter.
   */
  relationshipStartDateISO: "2026-09-16" as string,

  /**
   * Optional countdown to when you'll next see each other in person, shown
   * next to the days-together counter. Since you only know the month (not
   * the exact day), this counts down to the 1st of that month rather than
   * pretending to know a precise date. Leave nextMeetupDateISO as "" to
   * hide this countdown entirely.
   */
  nextMeetupDateISO: "2027-04-02" as string,
  nextMeetupLocation: "Davao",
  nextMeetupWhenLabel: "Next year",

  /**
   * Optional PIN code (any number of digits). When set, visitors must enter
   * this code on a lock screen before the site unlocks — a nice way to make
   * sure only the right person opens it. Leave "" to skip the PIN screen
   * entirely.
   */
  accessPin: "091626" as string,
  /** Optional hint shown on the lock screen to help them guess the PIN. Leave "" to hide it. */
  pinHint: "Hint: our first day as couples 💛",

  // --- Love letter (each item becomes one short paragraph) ---
  loveLetterParagraphs: [
    "Kyle, happy birthday, my love. Sometimes I still find it funny how we met. Who would've thought that a random encounter in Valorant would eventually lead me to someone who would become such an important part of my life? 'Di ko in-expect na yung simpleng pagpansin ko sa'yo noon would turn into something this special.",

    "I still remember how masungit you were when we first talked. You barely wanted to share anything personal about yourself, which, strangely enough, made me even more curious about you. Talagang ako pa yung unang nagparamdam, e no? Little did I know that the guy I was so curious about would eventually become someone I'd care about this much. :<",

    "I know I suddenly stopped talking to you after that first week. It wasn't because I lost interest. In fact, I think I was starting to like you, and that honestly scared me. Natakot lang ako na baka masyado akong ma-attach, only to lose you before I even got the chance to know you better. I wanted to take things slowly, di naman kailangang madaliin ang lahat. I just wanted to see where things would go without putting too much pressure on either of us.",

    "Then the Ella incident happened, and it made me realize that my feelings for you were already there, even when I wasn't ready to admit them. Perooo, really, alam kong gusto na kita noon. Di ko lang ine-expect na ganoon na rin pala kalalim yong attachment ko sa iyo ( • ᴖ • ｡) It made me realize that you had become someone I genuinely didn't want to lose. Looking back, I'm glad things unfolded the way they did because somehow, we found our way back to each other. Sobrang pangit ng simula natin and kung mababalik lang yong before, aamin nalang din ako sa iyo.",

    "I'm really happy that I got to know you beyond that first impression. I appreciate the little things you do, the time we spend together, our random conversations, our silly moments, and even the ordinary days when we're simply doing our own things but still have each other. Kahit wala tayong masyadong ginagawa, I'm happy just knowing you're there. Being with you is already something I appreciate so much. Sana kahit na nagstart ka na ulit sa school mo, makahanap ka pa rin ng time para magspend time with me and yk play ng games natin. :<",

    "For your birthday, my love, I hope you always remember to take care of yourself. Please don't push yourself too hard. Eat properly, get enough rest, and don't forget to take a breather whenever life gets overwhelming. I know you have your own responsibilities, worries, and stresses, but please don't let them weigh you down too much. Take things one step at a time, okay? You don't have to figure everything out all at once. And whenever things get too heavy, I hope you know that you can always lean on me. You can talk to me, let out your frustrations, or simply stay close when you need a little comfort. I want to be your safe place and emotional support, someone who listens and reminds you that you don't have to deal with everything on your own. Nandito lang ako by, through your good days and difficult ones. I'll always be cheering for you, believing in you, and reminding you how loved you are. Please be gentle with yourself, too. ♡",

    "Thank you for being part of my life, Kyle. I'm grateful that out of all the random people I could have met in Valorant, I happened to meet you. Ang weird ng naging simula natin, pero I wouldn't trade it for anything. I'm happy with what we have, with the memories we're making, and with all the little moments that are yet to come. I hope today reminds you how loved and appreciated you are, not just on your birthday but every single day. Happy birthday, bby. I'm always happy that it's you. I love you so much. Always, lovey. ♡",
  ] as string[],

  // --- Wishes & prayers ---
  wishesIntro: "A few things I keep hoping for you, Bubul:",
  wishes: [
    "May you always be healthy, happy, and at peace.",
    "May your dreams come true, one step at a time.",
    "May life be kinder to you, especially on difficult days.",
    "May you always be surrounded by genuine love and good people.",
    "May your 23rd year bring new opportunities, growth, and all the things you've been working hard for. Proud of you always, love. ♡",
  ] as string[],
  // --- Photos ---
  heroPhoto: {
    src: "/photos/7.jpg",
    alt: "Ihzra and Jani smiling together",
    caption: "",
  } as Photo,
  closingPhoto: {
    src: "/photos/7.jpg",
    alt: "A warm closing photo",
    caption: "",
  } as Photo,
  galleryPhotos: [
    {
      src: "/photos/2.jpg",
      alt: "Di sakin unang sinend, but, still sexy!",
      caption: "Di sakin unang sinend, but, still sexy!",
    },
    {
      src: "/photos/3.jpg",
      alt: "Photo before ka magpagupit??? Wah, aren't you one sexy, good-looking man, by?",
      caption:
        "Photo before ka magpagupit??? Wah, aren't you one sexy, good-looking man, by?",
    },
    {
      src: "/photos/4.jpg",
      alt: "Taga receive nalang talaga ako ng photos na sinend mo na sa iba no? LOL. But still, I love it. :<",
      caption:
        "Taga receive nalang talaga ako ng photos na sinend mo na sa iba no? LOL. But still, I love it. :<",
    },
    {
      src: "/photos/5.jpg",
      alt: "Just us, playing Black Myth: Wukong together",
      caption: "Just us, playing Black Myth: Wukong together",
    },
    {
      src: "/photos/6.jpg",
      alt: "Pogi mo talaga, by. :<",
      caption: "Pogi mo talaga, by. :<",
    },
    {
      src: "/photos/8.jpg",
      alt: "More mirror selfies, please!",
      caption: "More mirror selfies, please!",
    },
  ] as Photo[],

  // --- Relationship timeline ---
  timeline: [
    { date: "August 2026", description: "The start of our story" },
    {
      date: "2nd or 3rd week of August 2026",
      description:
        "Countless small moments that made me fall for you more than the last",
    },
    {
      date: "Last week of August 2026",
      description:
        "Ella incident that made me realize my feelings for you were already there and I didn't want to lose you.",
    },
    {
      date: "1st week of September 2026",
      description:
        "We found our way back to each other and started talking again, slowly getting to know each other better.",
    },
    {
      date: "Today",
      description: "Still so many stories left for us to write together",
    },
  ] as TimelineEvent[],

  // --- Reasons why (each item becomes one flip card) ---
  reasonsWhy: [
    "You're so witty, and I love how you always seem to know things I don't. Ang dami kong natututunan sa'yo, and somehow you always manage to make even random conversations interesting.",

    "We both love playing games, and I love having you as my gaming buddy. Ikaw na nga favorite teammate ko, kahit na feel ko lately sobrang stressed mo sakin sa valorant. Pwede ba, baby, wag ka ng mastress sakin sa game? (╥﹏╥)",

    "You make me see things differently. I love how you look at situations from another perspective, and how I get to learn little things about life just by talking to you. You make me think beyond what I already know.",

    "I love that you're a CS student and I'm an IT professional. Ang saya lang isipin na we can learn from each other, help each other figure things out, and maybe even build something together someday. Power couple sa tech, when? ;p",

    "You make me feel good about myself in ways you probably don't even notice. Whenever I doubt myself, you somehow make me see the things I fail to appreciate about me. You're doing such a good job at making me feel loved and appreciated, and I hope you never stop being that person.",

    "You're hella funny, and I swear, minsan hindi ko alam kung matatawa ako sa joke mo or sa confidence mong nakakatawa ka talaga. You make even the simplest conversations fun, and I love that I can be silly around you.",

    "And syempre, bisaya ka. HAHAHA. I love your humor, your expressions, and all the little things that make you so unapologetically you. Lahi ra gyud ka, Kyle. ;p",

    "I love how I can learn from you, laugh with you, play games with you, and talk about the most random things with you. Hindi lang kita boyfriend, you're also someone I genuinely enjoy spending time with.",

    "Most of all, I love that I get to know you more as time goes by. There's always something new to discover about you, and I look forward to learning more about the person you are. Hindi ako magsasawang kilalanin ka, by. Stay kind and humble. ♡",
  ] as string[],

  // --- About the distance (each item becomes one short paragraph) ---
  distanceParagraphs: [
    "I won't lie, being away from you is hard sometimes, by. There are days when I wish I could just walk up to you, give you a big hug, steal a few kisses, or simply sit beside you while we do our own things. Minsan, I wish I didn't have to settle for calls and messages when all I really want is to spend time with you in person. I miss you in ways that are sometimes difficult to put into words.",

    "Even with the distance between us, I hope you always feel how much I love and appreciate you. I look forward to our discord calls, your messages, and the little updates you share with me (kahit ang rare). Those little things make me feel closer to you, and they remind me that we're still sharing our days despite being miles apart. I hope you know that I'm always happy to hear from you, no matter how ordinary your day might seem. I want to be part of those little moments, too.",

    "But just a little more patience, love. Next year, April 2027, we'll finally get to see each other again in Davao! Plan palang pero sana matuloy. I can't wait to hold you, hug you for as long as I want, spend time with you, and finally make memories that don't have to happen through a screen. I don't need everything to be perfect or plan every second of our time together. I just want to be with you. Sana hindi na lang matapos agad yung time natin together. Until then, please remember that you're loved, missed, and always worth the wait. I'm counting down the days until I get to be beside you again. See you soon, my handsome boy. I love you! ♡",
  ] as string[],

  // --- When we meet again (bucket list for the reunion) ---
  reunionBucketList: [
    "Give you the biggest, tightest hug the moment I see you, followed by lots of kisses. I've missed you too much, by.",

    "Go on food trips, explore cute little places, and have a nature date together. I want to enjoy beautiful views, breathe some fresh air, and hold your hand while we explore.",

    "Play games together, whether it's our usual favorites or trying something new. Laro na may kasamang pangiinis sa iyo, by. LMAO.",

    "Have a cozy movie date, cuddle close, share snacks, and probably end up talking more than actually watching the movie.",

    "Take lots of pictures, go on little adventures, laugh about random things, and enjoy even the most ordinary moments. I just want to make as many memories with you as we can. ♡",
  ] as string[],

  // --- Surprise interactions ---
hugMessage:
  "Sending you the tightest hug and sweetest kisses, baby. Sana katabi na lang kita para hindi virtual ang lambing ko. And yes, may kiss tax ka pag nagkita tayo. No complaints allowed. ;p",

secretButtonLabel: "One more thing",

secretMessage:
  "I love you, Kyle. More than my words can explain. Thank you for being my favorite person, my gaming buddy, my safe place, and my pogi na medyo masungit. I can't wait to love you a little closer. Mwah! ♡",

/** Tapping the generator button below shows a random line from this list. */
sweetLines: [
  "You're my favorite notification. Kahit busy ako, ikaw talaga chine-check ko. ;p",

  "Miss na kita, baby. Can I please have unlimited hugs and kisses when I see you?",

  "You're lucky you're cute, because ang kulit mo minsan. HAHAHA. Love you, though.",

  "I'd choose you as my duo in every game, even if you're the reason we lose sometimes.",

  "Gusto lang naman kitang i-hug, i-kiss, at kulitin buong araw. Is that too much to ask?",

  "You're my favorite person to annoy and my favorite person to make lambing with.",

  "I hope you know you're stuck with me, baby. Wala nang atrasan. ;p",

  "I miss your face, your voice, your hugs, and everything about you. Medyo ikaw na talaga problema ko. HAHAHA.",

  "When we finally meet, expect extra clinginess. I've got months of lambing to make up for.",

  "You can have all my kisses, but don't think you'll get away without giving some back. Fair trade, by?",

  "You're handsome, funny, and ridiculously lovable. Nakakainis, bakit ba ang pogi mo?",

  "Reminder: Your girlfriend needs attention, affection, and occasional forehead kisses. Thank you for your cooperation.",

  "I love you even when you're masungit, makulit, and being a certified pain in the ass. That's commitment. ;p",

  "Can't wait to hold your hand, share blankets and cuddle you, and make you forget what personal space means. HAHAHA.",

  "Distance better behave, because your girlfriend is running out of patience and has a lot of kisses to collect.",
] as string[],

  // --- Background music ---
  // Put an audio file in public/music/ and fill in the path here, e.g. "/music/song.mp3"
  // A direct URL to an audio file also works — but it must point straight at
  // the audio file itself, not a YouTube/Spotify/Apple Music page. A page
  // link (like music.youtube.com/watch?v=...) will not play; the <audio>
  // tag can only stream an actual .mp3/.ogg/.wav file.
  songUrl: "/music/about-you.mp3" as string,
  songTitle: "About You by The 1975",
};

export type Content = typeof content;
