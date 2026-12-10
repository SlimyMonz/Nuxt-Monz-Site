import { Tag } from "~/types/contentTypes";
import type { BlogPost, HeroInfo } from "~/types/contentTypes";

export const heroInfo: HeroInfo = {
    headline: "Personal Blog",
    title: "Monster Talks",
    description: "News, ramblings, thoughts, etc.",
};

export const BlogPosts: BlogPost[] = [
    {
        id: 0,
        title: "First post!",
        date: "2026-08-20",
        tags: [Tag.Personal],
        body: `This is my first blog post! I wanted to have this here for some data until I make more of the site. This should be good for now until I do more!"
        `,
    },
    {
        id: 1,
        title: "Second post!?",
        date: "2026-08-22",
        tags: [Tag.Art, Tag.Tech],
        body: `<p>Whoa! Second post! I created the <strong>Art page</strong> and now it's there! I went through a lot of iterations before I was happy with it.
        I tried having a fancy carousel of images, but it didn't look right and it was kinda repetitive visually.</p><br>
        <p>Using <strong>Nuxt/NuxtUI</strong> is nice, but after creating the manifest for all of the images... kinda feels silly to even use Nuxt when most of the work was done by hand.
        Sure, I can use a <code>v-for</code> loop to make each gallery, but honestly copy/pasting a <code>div</code> isn't as hard as writing 700 lines just to model photo URLs and directories.
        There's an easier way to generate a manifest on build, but I low key got confused by it and I didn't want to spend a whole week troubleshooting a simple idea.
        Basically: <strong>It's my fault! Oh well!</strong></p><br>
        <p>If you want, you can look at the source code for the art page:
            <a
                href="https://codeberg.org/Monz/nuxt-monz-site/src/branch/main/app/pages/art.vue"
                target="_blank"
                rel="noopener noreferrer"
                style="color: red; font-weight: bold;"
            >
                [ HERE ]
            </a>
        </p>
        <p>Oh also you'll probably notice I'm using some fancier styling here in the post already~ <strong>THE POWER OF HTML!</strong> </p>
        `,
    },
    {
        id: 2,
        title: "Two posts in one day!",
        date: "2026-08-22",
        tags: [Tag.Art, Tag.Tech],
        body: `<p>I really REALLY wanted to get the Album Gallery thing working in the Photos section. You can check that out
        <a
            href="/photos"
            target="_blank"
            rel="noopener noreferrer"
            style="color: red; font-weight: bold;"
        >
            [ HERE ]
        </a></p><br>
        <p>Otherwise, not much else! I did add some theming, too. It's supposed to match my Monz colors with the black/red/white and some purple.
        Nothing is purple, yet! But that's because I don't think a lot of my stuff uses secondary colors. No big deal!</p><br>
        <p>OH YEAH. I did add some links in the footer. FurAffinity especially: I was suprised they had an icon in the simple-icons pack! Very very cool.
        Scroll on down to the footer at the bottom of the page to check it out~</p>
        <br>
        <p>UPDATE so I don't need to make another post: I made the ABOUT page, too! WOW!!!</p>
        `,
    },
    {
        id: 3,
        title: "Huge refactor of code.",
        date: "2026-08-23",
        tags: [Tag.Music, Tag.Personal, Tag.Tech],
        body: `<p>I'm actually quite tired now, I spent my entire weekend writing up my website. Might take a break from work this upcoming week. Anyway, the new things!</p><br>
        <p>First off: I updated the About, Art, and Photos pages. They weren't great on mobile, but now they are!</p>
        <p>Second: Music page is pretty much done!
        I never meant for it to be anything ultra-fancy, just wanted to share the music I REALLY like.
        It's like... purely 10/10 albums.
        I still need to add more, but for now this is good.</p>
        `,
    },
    {
        id: 4,
        title: "Progress report on the site.",
        date: "2026-08-25",
        tags: [Tag.Food, Tag.Personal, Tag.Tech],
        body: `<p>Currently stuck in meetings at work. Instead of letting time slip by as people talk about information that isn't directly related to me, I felt the need to stay productive.</p>
        <p>Generally, I don't have a very strong "grindset-mindset" attitude, but I really don't like sitting around doing nothing when I know I can do literally anything else.</p>
        <br>
        <p>Anyway! I have finished working on two pages. The first one seems kinda sad, but I made it because I want to remember people: an Obituary page.</p>
        <p>The other page I made is the Recipes page. Only four on there so far. I need to source more recipes! If you have any: <a href="mailto:web_recipe@monz.us" style="color: red; font-weight: bold;">send me an email.</a></p>
        `,
    },
    {
        id: 5,
        title: "Almost completed website.",
        date: "2026-08-26",
        tags: [Tag.Books, Tag.Movies],
        body: `Created the books and movies pages!!! Gonna keep this a short post because I still have the ACTUAL HOME PAGE to complete. But all of the others done! Now I can make the home page look real nice.
        `,
    },
    {
        id: 6,
        title: "Website completion day and a victory lap!",
        date: "2026-08-27",
        tags: [Tag.Personal, Tag.Tech],
        body: `Here we go! My website is completed. At least, the basic bones of it is.
        I still plan to make some updates! For now, just little things like adding more books/movies/music to a page.
        At some point I'd like to have an animated background. There's this really cool UI suite called 'Inspira-UI' that has a silky-wavy animation.
        Also I still need to make a site badge! AUGGGHH. Pixel art is hard. Still, one step at a time! I'm just glad to have my site up and going.
        There's definitely a ton of optimizations I could make code-wise. Lots of reused text/components, but I don't really care about that.
        <br><br>
        I hope people like the site! And even if nobody sees it, I made it for myself anyway.
        `,
    },
    {
        id: 7,
        title: "Added a few more things...",
        date: "2026-08-29",
        tags: [Tag.Games, Tag.Personal, Tag.Tech],
        body: `...and started to actually enjoy my weekend! The website has a really cool background now. It came from <a href="https://shader.gallery/" style="color: red; font-weight: bold;">shader.gallery</a>.
        Getting the shader to work wasn't actually all that difficult. Many smarter people have done the hard work for me! What I did do is optimize it by restricting the resolution to 360p and FPS to 30. There's a 4-pixel blur to make it a lil smoother.
        <br>
        I also had to do a bunch of changes such as update how my data was represented and sorted. Now each page should be sorted as-expected!
        <br>
        At some point, I still want to update the Main home page. Specifically, the section that has the latest Art, Book, Movie, and Music.
        Ideally, it would be a bit prettier in some way with a lil description about the page and most recent material.
        <br>
        As for what I've been doing this weekend? Playing tons of a game called "Keep Digging." It's literally just a game about digging. I like it!
        <br>
        Dausty and I have been watching episodes of Demon Slayer. We finished the Entertainment District Arc and are now on the Swordsmith Village part. I really enjoy how the show's storytelling flows.
        <br>
        Anyway, thanks for visiting my site if you're reading this! Have a super cool day~
        <br><br>
        AUGH right before posting this I had to fix a nasty bug: These blog posts use v-html so I can post links etc inside the body. This was causing rendering issues!! Had to wrap it in a ClientOnly tag. Glad that's fixed!!!!
        `,
    },
    {
        id: 8,
        title: "Fully-loaded Mac mini, Android sucks now, Apple also kinda sucks, and romhacks.",
        date: "2026-09-11",
        tags: [Tag.Books, Tag.Games, Tag.Opinion, Tag.Personal, Tag.Tech],
        body: `Haven't made a ton of updates to the website this time! I did some code cleanup and refactoring, but nothing crazy.
        Though, I haven't even added any new movies/music/books. TBF, that's because I haven't seen or listened to any worth adding, yet.
        I do plan to read the next book in the Three Body Problem series. I didn't even know it was a trilogy until my coworker told me.
        <br><br>
        Anyway, yeah! It's <a style="color: red; font-weight: bold;"> 9/11!!!!!!!!</a> That's all I have to say about it.
        <br><br>
        Something I'm excited for coming up is the Mac mini I ordered. It's my first top-of-the-line Apple computer! I opted for the M6 with 32GB of RAM, 2TB of storage, and 10Gbps ethernet.
        I plan to have it for a decade as my 'everything except games' desktop. Going to have all of my files on it locally, with iCloud sync, and MEGA Backups. Plus, I can use it as a media server!
        With my lifestyle, I've found that I don't play games as much anymore. I like hanging with my family, watching videos, listening to music, etc.
        Gaming is still a large part of my life, but I don't need my giant desktop PC setup to be running 24/7 and using a ton of electricity while only browsing the internet.
        Basically: I wanted something low-power that can store all my files and be used for everyday computing until I need my PC for gaming.
        I feel very privileged now. Hell, when I was working retail, I had to choose between getting ONE smart item! From: PC/console/laptop/TV/smartphone and you can only choose ONE. Bad times back then!
        There was a point where I was trying to consider selling my Macbook Neo and get a Macbook Pro, but holy fuck it would be like $3000 to do that with the specs I need. It was actually cheaper to keep the Neo!
        <br><br>
        Maybe nobody is asking this question: "Why are you moving away from Linux?" and I'm not! I promise!!! It's just that iPhone is the best phone for my life until Linux phone becomes a thing.
        I'll be real: I fucking hate Google. I hate them and everything they're about. I also hate Microsoft with a passion. But specifically Google, because they're doing a lot of stupid shit with Android.
        Android could have been perfect if it wasn't for Google. Their whole iOS-ification of Android ruined it. Android 17 is the end of third-party app installs.
        Obviously, there will be workarounds, but every year they make it harder. And honestly? I don't care to keep up with it. The other issue I have is with Android Developers.
        There are a handful of them that are good beans, but most suck so hard. So many apps are AI-coded slop. Plus I'll be real, Android app dev sucks as a whole. It's quite a fragile process. 
        Speaking of AI, Android is turning into this horrible AI-focused platform. Because of Google, it's one of the most invasive privacy-killing platforms that mine your data and force AI on ya.
        Let's be real: Apple isn't the savior of mankind in this regard or anything. But with every single company forcing slop in our faces, I will admit Apple's seems the least offensive.
        That's not a high bar, nor even good, but it's edible slop compared to the competition. So in the battle of the least evils, I'll take it. Ideally, I'd have a Linux phone with none of it.
        But we don't live in that world. <b>There is no Linux Phone that matters today.</b> This isn't to be mean to the devs currently working to make it happen. I'm sure they're fully aware.
        <b>ANYWAY</b> all that to say nobody makes a phone I care to use except Apple.
        <br><br>
        Oh right, Apple released their new stuff the other day. Or should I say, they released the iPhone Duo and pretty much nothing else.
        I'm actually surprised they didn't release even a minor chipset upgrade to the 17/Air. But they did increase prices! Cool, my iPhone Air is worth more than I bought it.
        I will say that the iPhone Duo seems pretty neat. And I am tempted to give it a shot, but I still have my general reservation about foldables. The price, for one.
        Yes, it's $2000 for 256GB of Storage (should have started at 1TB IMO), but it's still a folding phone with moving parts. I suppose only time will tell on how long it lasts.
        Or I'll watch one of those YouTube channels that destroys phones. I'd like to think Apple being late to the game means they've spent all this time on R&D in a way nobody else has.
        Will I actually get one? There's a high chance I'll go to BestBuy, play with it a bit, and then decide there and then. Will I need one? Absolutely not. I just like playing with new toys.
        <br><br>
        Right! I've been playing with old toys! Been using my GBA SP emulator portable thingy (RG35XXSP?) to play some GBA romhacks.
        Recently beat both Aria of Sorrow Alter and Metroid: Desolation. Both are really good! The Castlevania game is a nice lil remix of Aria of Sorrow's map with more difficulty.
        The Metroid game is quite good and fairly polished. I wouldn't call it Nintendo-polished, but it's quite well-made. VERY large maps and tons of hidden items. Even power-ups are hidden!
        It does have a "new game plus" type of deal where you restart the game on a new-game difficulty called "true ending" that I need to play through and try. I think I'll give it a go!
        <br><br>
        That's all for now I suppose! Been nice catching up here and using my lil blog as a diary for today. Can't say I'll do this often, but it does feel relaxing to do. Take care~
        `,
    },
    {
        id: 9,
        title: "Business trip, internet woes, iPhone Duo, and Control Resonant",
        date: "2026-10-22",
        tags: [
            Tag.Games,
            Tag.Opinion,
            Tag.Politics,
            Tag.Tech,
            Tag.Travel,
            Tag.Work,
        ],
        body: `Last month I went on my first ever business trip! It was so boring. And they didn't even talk about anything I needed to be there for. I basically spent the entire time
        reading the Three Body Problem trilogy's last two books. The food was good, but I wasn't happy about leaving home to be in a red-state area. At least I got some overtime pay out of it.
        <br><br>
        I recently decided to stop using an RSS reader entirely. Lately, it feels like almost all tech news outlets have become incredibly obnoxious, often just parroting strange,
        coordinated campaigns pushing a pro-AI agenda. It's exhausting, and I'm completely done with it. Hearing about AI 24/7 since 2023 has been the worst.
        <br><br>
        The current state of the internet feels genuinely scary right now. Communities like FurAffinity are constantly at risk of shutting down due to pressure from ultra-conservative groups,
        which is incredibly frustrating and disheartening. The internet is supposed to be weird! Leave us alone, please!
        <br><br>
        On a more positive note, I created another website based on this one over at  <a href="https://ragamuffin.page/" style="color: red; font-weight: bold;">ragamuffin.page</a> and you can really see the resemblence.
        While working on their site, I also added some new animations to mine site! If you're here, you may have noticed that things slide/pop in real nicely. I still haven't figured out a good way to add animations to the
        galleries, but that will come at another point. 
        <br><br>
        I also had a really nice job interview today! While I kinda flubbed a few of the technical questions, it really wasn't that bad overall. I usually manage to get by on my personality,
        so I'm really hoping that carries me through this time, too! They asked weirdly easy questions at first and then it got intensely specific to where I basically had no idea what to say.
        <br><br>
        I've just been waiting for my custom office chair to come in. My Mac mini M6 finally arrived and it's fully loaded! That's what I'm using to code this site, btw~
        <br><br>
        Been keeping up with the iPhone Duo reviews coming out and... I dunno! Kinda interested, but not sure I'm really that into the idea of getting one. Maybe if I feel like wasting <a style="color: red; font-weight: bold;">$2000!?!</a> (+tax). Alright maybe not.
        I think I'd rather pay off my student loans, car, and mortgage before I even consider dropping that number on a device... awh shit that's how much my Mac mini cost. Either way, it's gonna take
        some time for developers to get the apps updated for the Duo. I remember when it went from iPhone 8 to X and it took forever just to adjust to the removal of the home button and chin. Hell, for you oldies out there
        you probably remember going from the iPhone 4 to the 5 where apps just wouldn't fill the entire height. Apps were so weird back then. I miss weird. Maybe weird is justification enough for a Duo?? We'll see if I
        get that job first.
        <br><br>
        Oh yeah I beat Control Resonant! Very fun game. I think I still prefer the first game, if not specifically becaused of the fact it was constantly oozing style. This second entry had a little bit less
        of that artistic flair, due to being in a city setting. However, it made up for the difference in action gameplay! Definitely a lot more fun/smooth and action-y. Idk, both games are great with each one
        having their own issues. I was hoping Dylan would have felt just a bit more powerful, but it never quite felt like it went off the rails as you levelled up. Eventually you situate into a playstyle and stick with it.
        <br><br>
        Guess that's all for now! I hope whoever reads this has the best day of their life!!!
        `,
    },
    {
        id: 10,
        title: "Talking about my poor financial decisions and ice cream.",
        date: "2026-10-24",
        tags: [Tag.Food, Tag.Personal, Tag.Reviews, Tag.Tech],
        body: `Sooooo I'm a slut for capitalism and ended up going for the iPhone 18 Pro Max 512GB in Black. HOWEVER! I decided I do NOT want the iPhone Duo at all for the first generation.
        Has anyone see the awful L-shaped destruction of the inner screen going around? <a href="https://i.redd.it/7iz94t8vaixh1.jpeg" style="color: red; font-weight: bold;"> Like seriously look at this. </a>
        My main reasoning to replace my iPhone Air boils down to the following:
        <br><br>
        <style>
        .grid-list {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
            list-style: none;
            counter-reset: item;
            padding: 0;
        }
        .grid-list li {
            counter-increment: item;
            padding: 16px;
            border: 1px solid #ccc;
            border-radius: 8px;
        }
        .grid-list li::before {
            content: counter(item) ") ";
            font-weight: bold;
        }
        </style>

        <ol class="grid-list">
        <li>The iPhone Air battery sucks</li>
        <li>The iPhone Air gets hot as fuck</li>
        <li>The iPhone Air camera sucks</li>
        <li>I was looking for a camera</li>
        </ol>
        <br>
        For the 'looking for a camera' one, I mean I was specifically looking for a point-and-shoot or DSLR like back in the non-smartphone days with the Nikon and Canon and whatever.
        The wild thing is that most point-and-shoots and cheaper DSLRs are <b>WORSE</b> than an iPhone camera! Insane, honestly. So this is how I justified my purchase.
        And... damn I really do like the 18 Pro Max. It's not really a mega-upgrade (iPhones honestly haven't been since the 11/12/13 line), but it's unsurprisingly the best
        version of an iPhone today. I'm glad Apple isn't afraid to let the Pro lineup be a bit chunky. The battery thickness and cooling makes a huge difference. The dynamic island
        update is probably the most "okay" part. The camera? Wow, a variable aperature inside a phone is insane. 
        <a href="https://www.cnet.com/tech/mobile/how-samsung-galaxy-s9-variable-aperture-camera-works-mwc-2018/" style="color: red; font-weight: bold;">Yeah, it's been done before</a>, but it's still really cool!
        <br><br>
        Anyway, today was also the last day for a local ice cream place. Getting colder so they gotta close for the season. So sad! At least I got a lil quart of chocolate ice cream with brownie bits.
        Mmmmmmm~
        `,
    },
    {
        id: 11,
        title: "New Job, New Game, New Juice",
        date: "2026-11-14",
        tags: [Tag.Food, Tag.Games, Tag.Health, Tag.Tech, Tag.Work],
        body: `<b>Job Update! </b><br>
        I've been low-key looking at new positions over the past year. Not really applying to jobs hardcore, but keeping an open mind.
        Well, a recruiter reached out saying that a company is hiring. They asked what I wanted, I gave a number at the highest on their pay range.
        I didn't put much thought into it, but then an interview date was set. I had the interview and didn't get much of an update for a week or two.
        After, they actually wanted a second interview! The recruiter gave me a bit of an ego: he hadn't had anyone get this far yet.
        So we set up the second date. It was mostly the same as the previous interview, just with a few different people.
        Immediately after, my recruiter said they wanted to bring me on! Okay, wow, I'm getting a max payout! Crazy. That's a 45% raise!!
        Going from 3 days in-office to fully remote is gonna be so nice. I really hate working in an office. Too many distractions.
        There is that feeling of missing the people I work with. Genuinely, I got along with everyone and kinda liked some of them.
        But work is work no matter where one goes. I'm glad we had a good run, and I'm happy to be moving forward.
        <br><br>
        <b>iPhone Duo… No thanks!</b><br>
        While I was heading over to pick up the Ocarina of Time Remake, I had a chance to check out the iPhone Duo in person.
        Honestly? Not happy with it. The hinge IS incredible and tough to describe. However, I very much dislike the inner screen.
        When I rub my fingers across the inner display, it's lumpy and has too much give. The sensation is very off-putting.
        Unlike an iPad where the screen is hard and rigid, the inner Duo display is just so fragile, soft, and flimsy-feeling.
        At least the matte finish is as good as the marketing says. I literally can't see the crease nor any imperfections.
        Either way, I won't be getting an iPhone Duo until some indefinite generation. I cannot justify it, especially with all the issues.
        Something I wish Apple did was just release the front of the Duo as a sort of funny-sized square-ish iPhone.
        Basically, think of the front of the Duo without that asymmetric rounding of the edges and it can't open up.
        I crave smart devices in awkward sizes and form factors!
        <br><br>
        <b>Gaming too much!</b><br>
        Got the Legend of Zelda: Ocarina of Time remake! Considered a Switch 2 special edition, but… eh.
        Only would have picked one up to give to a friend, but they ended up getting one in the end! Hooray for them~
        Well, after only two days I 100% completed the game. Every single heart piece, item, and even gold skulltula. Everything!
        One of my prouder achievements with the game is getting the final Biggoron sword before facing any of the five temples.
        I didn't actually know that was possible, but it's really not that hard. I wonder how many quality-of-life changes there were.
        The game is just so gorgeous, too. Like… wow. It's a must-have for the Switch 2. 10/10 honestly! Loved every minute.
        <br><br>
        <b>JUICY</b><br>
        Amazon sent me over a juice press to review and I've already made soooo much juice! I refilled an empty container with it already.
        It's really cool! Though, I quickly realized I've got an intolerance/allergy to kiwi. That makes me super sad! I love kiwi!!!
        I might be able to drink kiwi juice if I cook it. I'm planning on taking the fruit juice I've made and just boiling it for a while.
        Not sure if anyone else with allergies knows this, but sometimes cooking things can break down the allergens. I can have peanut-oil donuts for this reason!
        Otherwise, Apples are the perfect fruit for the juicer. I love me some apple juice! And I can turn the pulp into a syrup infusion for tea. Mmmm~
        I'm also trying to eat a lot less now. I've reduced my portions in half and I'm trying to be mindful of how full I feel.
        And by full, I mean how not-hungry I am. One is not supposed to feel full, just not-starving. I've basically been eating until FULL my whole life.
        Gotta reprogram myself to know that not-full doesn't mean hungry. It's a work in progress, but I think I'm getting it~
        <br><br>
        <b>Smart Home</b><br>
        Last on my list is finally giving smart home stuff another shot. Why? Amazon sent me seven boxes of smart accessories.
        The only thing missing was some way to control them. And the timing couldn't have been better: The Apple Home View just released!
        So I went to BestBuy and picked up my new Home View. There was a huge line that Friday… of scalpers trying to buy Pokémon cards.
        Fuck those people, btw. Hate scalpers. Also hated them for scalping all the Switch 2 editions. But I digress.
        The Home View is a really neat device! I thought it would kinda suck and warrant a return, but it's honestly fantastic.
        I don't think I'm ever going to fit the nuclear family aesthetic that Apple thinks I would, but as a home accessory I love it.
        It actually feels like the missing “third pillar” from Apple in the smart home space. HomePods weren't a great Hub ever.
        The only thing kinda silly about the Home View is that it doesn't have real FaceID. Why not?? That should have been an easy inclusion.
        Anyway, now most of the first floor of my house has smart bulbs and lights. I decided against doing smart switches for a reason:
        It's always a good idea to have something not-smart to turn off the “smart” stuff in case the network goes down. Like an emergency OFF.
        Plus, I'd probably have to do some electrical work and pay a ridiculous amount just to replace our brand-new “dumb” light switches.
        Really, all I have to do is remember not to flip the switches off. I think I can manage. Some of the lights aren't even connected to switches.
        <br><br>
        That's all for now! I'm really enjoying the colder weather and wearing layers. Gosh, I always miss how fashionable one can be when it's not hot out.
        `,
    },
];
