import { 
    Hero, 
    Terminal, 
    ButtonLink,
    Caret, 
    SectionHeader, 
    FeatureCard, 
    TopicTreeCard, 
    ProblemPreview, 
    CodeSnippet, 
    ActivityFeed, 
    ComparisonTable, 
    FAQAccordion, 
    CTAStrip 
} from 'ui-template'

export default function LandingPage() {
    return (
        <div className="flex flex-col">
            {/* HERO */}
            <Hero
                className="bg-background"
                eyebrow={
                    <>
                        <span className="bg-accent/10 text-accent px-2 py-0.5 rounded-sm text-[0.7rem] font-mono border border-accent/20">v0.1.0</span>
                        <span className="font-mono text-xs text-muted-foreground">// interview prep · built for devs</span>
                    </>
                }
                title={
                    <>
                        <Caret size="xl" className="mr-3" />
                        understand the pattern.<br />
                        <span className="text-muted-foreground/60">skip the cram.</span>
                    </>
                }
                description="400+ interview questions with first-principles explanations, spaced repetition, and one daily drill. Built for developers who'd rather understand why an answer works than memorize that it does."
                actions={
                    <>
                        <ButtonLink variant="primary" size="lg" href="/register" leftIcon={<span className="text-current/60 mr-0.5">▸</span>}>start training</ButtonLink>
                        <a href="#daily" className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors group">
                            view daily challenge <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                        </a>
                    </>
                }
                meta={
                    <>
                        <span>v0.1.0</span>
                        <span className="text-border-strong">·</span>
                        <span>12,847 devs training</span>
                        <span className="text-border-strong">·</span>
                        <span>428 questions</span>
                        <span className="text-border-strong">·</span>
                        <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" /> status: online</span>
                    </>
                }
                visual={
                    <Terminal 
                        path="~/training/daily"
                        lines={[
                            { mark: '$', body: 'grok daily', tone: 'dim' },
                            { mark: '▸', ts: '14:32:08', body: <><span className="text-accent-2 font-bold">LOADED</span> Q-0412 · hash-map · medium</> },
                            { mark: '▸', ts: '14:33:14', body: <><span className="text-muted-foreground font-bold">ATTEMPT</span> 1 · <span className="text-destructive font-bold">INCORRECT</span> · O(n²) solution</>, tone: 'muted' },
                            { mark: '▸', ts: '14:34:02', body: <><span className="text-warning font-bold">HINT</span> think about collisions and load factor</>, tone: 'warn' },
                            { mark: '▸', ts: '14:37:41', body: <><span className="text-accent font-bold">ATTEMPT</span> 2 · <span className="text-accent font-bold">CORRECT</span> · O(1) amortized</>, tone: 'success' },
                            { mark: '▸', ts: '14:37:41', body: <><span className="text-accent-2 font-bold">EARNED</span> +50 XP · streak · day 14</> },
                            { mark: '▸', ts: '14:37:42', body: <><span className="text-accent-2/60">PROGRESSION</span> [██████████████░░░░] 78%</> },
                        ]} 
                    />
                }
            />

            {/* METHOD */}
            <section className="py-24 bg-background border-t border-border/50" id="method">
                <div className="max-w-[1280px] mx-auto px-8">
                    <SectionHeader 
                        eyebrow="method" 
                        title="the loop" 
                        lede="Four mechanics, one goal: build interview-grade intuition without grinding through a thousand nearly-identical problems." 
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                        <FeatureCard 
                            number="01" 
                            title="daily drill" 
                            description="One curated problem, rotated at 00:00 UTC. Five to fifteen minutes. Designed to be the smallest unit of consistent practice."
                            preview={
                                <div className="flex items-center gap-2">
                                    <span className="uppercase tracking-[0.08em] text-[0.64rem] text-muted-foreground">today</span>
                                    <span className="text-foreground">Q-0412</span>
                                    <span>·</span>
                                    <span className="text-foreground">hash-map</span>
                                    <span className="text-accent font-semibold ml-auto">+50 XP</span>
                                </div>
                            }
                        />
                        <FeatureCard 
                            number="02" 
                            title="spaced repetition" 
                            description="Missed problems resurface on an interval that widens as you get them right. A scheduler that knows what you're forgetting."
                            preview={
                                <div className="flex items-center gap-2">
                                    <span className="uppercase tracking-[0.08em] text-[0.64rem] text-muted-foreground">next</span>
                                    <span className="text-foreground">Q-0412</span>
                                    <span>·</span>
                                    <span className="text-foreground">review in</span>
                                    <span className="text-accent font-semibold ml-auto">3d</span>
                                </div>
                            }
                        />
                        <FeatureCard 
                            number="03" 
                            title="first-principles" 
                            description="Every answer explains the why. Why hash-map lookup is amortized, not guaranteed. Why load factor matters."
                            preview={
                                <div className="flex items-center gap-2">
                                    <span className="uppercase tracking-[0.08em] text-[0.64rem] text-muted-foreground">explain</span>
                                    <span className="text-foreground">why</span>
                                    <span>·</span>
                                    <span className="text-foreground">not just what</span>
                                </div>
                            }
                        />
                        <FeatureCard 
                            number="04" 
                            title="xp progression" 
                            description="Levels, achievements, a weekly leaderboard. Numbers that measure real progress, not cartoon fanfare."
                            preview={
                                <div className="flex items-center gap-2">
                                    <span className="uppercase tracking-[0.08em] text-[0.64rem] text-muted-foreground">you</span>
                                    <span className="text-foreground">LV.04</span>
                                    <span className="text-accent-2 font-semibold ml-auto">+50 XP</span>
                                </div>
                            }
                        />
                    </div>
                </div>
            </section>

            {/* TOPICS */}
            <section className="py-24 bg-background border-t border-border/50" id="topics">
                <div className="max-w-[1280px] mx-auto px-8">
                    <SectionHeader 
                        eyebrow="coverage" 
                        title="what you practice" 
                        lede="Six categories, 428 questions. Curated by engineers who've been on both sides of the whiteboard." 
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <TopicTreeCard 
                            title="data-structures" 
                            totalCount={92} 
                            topics={[
                                { name: 'arrays · strings', count: 18 },
                                { name: 'hash maps · sets', count: 14 },
                                { name: 'linked lists', count: 11 },
                                { name: 'trees · tries', count: 20 },
                                { name: 'heaps · priority queues', count: 12 },
                                { name: 'graphs', count: 17 },
                            ]} 
                            href="#topics" 
                        />
                        <TopicTreeCard 
                            title="algorithms" 
                            totalCount={104} 
                            topics={[
                                { name: 'sorting · searching', count: 15 },
                                { name: 'two pointers · sliding window', count: 14 },
                                { name: 'recursion · backtracking', count: 18 },
                                { name: 'dynamic programming', count: 24 },
                                { name: 'greedy', count: 12 },
                                { name: 'graph traversal · shortest path', count: 21 },
                            ]} 
                            href="#topics" 
                        />
                        <TopicTreeCard 
                            title="systems-design" 
                            totalCount={74} 
                            topics={[
                                { name: 'caching · cdn', count: 12 },
                                { name: 'load balancing', count: 9 },
                                { name: 'queues · pub/sub', count: 11 },
                                { name: 'rate limiting', count: 8 },
                                { name: 'storage · sharding', count: 18 },
                                { name: 'full systems (twitter, uber, chat)', count: 16 },
                            ]} 
                            href="#topics" 
                        />
                        <TopicTreeCard 
                            title="concurrency" 
                            totalCount={48} 
                            topics={[
                                { name: 'threads · locks · mutexes', count: 10 },
                                { name: 'async · promises · event loop', count: 12 },
                                { name: 'race conditions · deadlocks', count: 9 },
                                { name: 'channels · actors', count: 8 },
                                { name: 'memory models · atomics', count: 9 },
                            ]} 
                            href="#topics" 
                        />
                        <TopicTreeCard 
                            title="databases" 
                            totalCount={62} 
                            topics={[
                                { name: 'indexing · b-trees · lsm', count: 12 },
                                { name: 'transactions · isolation', count: 11 },
                                { name: 'joins · query planning', count: 9 },
                                { name: 'replication · consistency', count: 14 },
                                { name: 'normalization · modeling', count: 8 },
                                { name: 'sql · nosql trade-offs', count: 8 },
                            ]} 
                            href="#topics" 
                        />
                        <TopicTreeCard 
                            title="networking" 
                            totalCount={48} 
                            topics={[
                                { name: 'tcp · udp · quic', count: 10 },
                                { name: 'http · http2 · websockets', count: 11 },
                                { name: 'dns · tls · certificates', count: 9 },
                                { name: 'load balancers · proxies', count: 8 },
                                { name: 'cors · csrf · auth flows', count: 10 },
                            ]} 
                            href="#topics" 
                        />
                    </div>
                </div>
            </section>

            {/* PROBLEM PREVIEW */}
            <section className="py-24 bg-background border-t border-border/50">
                <div className="max-w-[1280px] mx-auto px-8">
                    <SectionHeader 
                        eyebrow="sample" 
                        title="see how it feels" 
                        lede="A real question card with a real explanation — the way every answer is written. No walls of code, no answer-key dumps." 
                        align="center"
                    />
                    <div className="mt-16">
                        <ProblemPreview 
                            id="Q-0412"
                            topic="hash-map"
                            difficulty="medium"
                            xp="+50 XP"
                            question="Why is hash map lookup O(1) amortized, not guaranteed?"
                            codeIllustration={
                                <CodeSnippet>
{`// typical hash-map lookup
const map = new Map();
map.set("user:1482", "ada.k");
map.get("user:1482"); // O(1) amortized — usually.`}
                                </CodeSnippet>
                            }
                            explanation={
                                <>
                                    <p>
                                        The <strong>O(1)</strong> promise is about <strong>amortized cost</strong>, not worst case.
                                        A hash map stores entries in an array of buckets. The hash function maps a key to a bucket
                                        index; in the best case, each bucket holds exactly one entry and lookup is a single array access.
                                    </p>
                                    <p>
                                        Two things break this best case. First, <strong>collisions</strong>: different keys can hash to the
                                        same bucket. Common resolutions — chaining (linked list per bucket) or open addressing — turn a
                                        single lookup into a small scan. As long as the <strong>load factor</strong> (entries ÷ buckets)
                                        stays below a threshold (typically 0.75), that scan averages to constant time.
                                    </p>
                                    <p>
                                        Second, <strong>rehashing</strong>: when the load factor exceeds the threshold, the map allocates
                                        a larger backing array and re-inserts every entry. That single operation is <code>O(n)</code>. But
                                        because it happens rarely — roughly once per <code>n</code> insertions — the cost spreads across
                                        insertions and averages back to <code>O(1)</code>. That&apos;s the &quot;amortized&quot; part.
                                    </p>
                                    <p>
                                        Worst case is still <code>O(n)</code>: pathological inputs (or a weak hash function) can force every
                                        key into the same bucket, turning the map into a linked list. Production hash maps defend against
                                        this with randomized hashing and tree-based collision fallbacks. Interview answer: constant time
                                        on average, linear in the worst case, and the hash function&apos;s job is to make the worst case
                                        vanishingly unlikely.
                                    </p>
                                </>
                            }
                            ctaHref="/register"
                        />
                    </div>
                </div>
            </section>

            {/* ACTIVITY & COMPARISON */}
            <section className="py-24 bg-background border-t border-border/50">
                <div className="max-w-[1280px] mx-auto px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div>
                            <SectionHeader 
                                eyebrow="community" 
                                title="12,847 devs" 
                                lede="Join a growing community of developers mastering first-principles logic." 
                            />
                            <ActivityFeed 
                                items={[
                                    { timestamp: '16:04:12', user: 'kyle_d', action: 'solved', target: 'Q-0842', reward: '+50 XP', tone: 'accent' },
                                    { timestamp: '16:05:48', user: 'sarah_m', action: 'achieved', target: 'streak_14', reward: 'LV.04', tone: 'accent-2' },
                                    { timestamp: '16:08:22', user: 'james_w', action: 'attempted', target: 'Q-0121' },
                                    { timestamp: '16:10:05', user: 'dev_jane', action: 'solved', target: 'Q-0015', reward: '+100 XP', tone: 'accent' },
                                    { timestamp: '16:12:30', user: 'mike_r', action: 'achieved', target: 'fast_solver' },
                                    { timestamp: '16:15:10', user: 'coder_bee', action: 'joined', target: 'GrokInt' },
                                ]} 
                            />
                        </div>
                        <div>
                            <SectionHeader 
                                eyebrow="why us" 
                                title="the difference" 
                                lede="We cut through the noise to focus on what actually matters in an interview." 
                            />
                            <ComparisonTable 
                                rows={[
                                    { feature: 'curriculum', competitor: 'random list of 2k problems', grokint: 'curated paths by topic' },
                                    { feature: 'explanations', competitor: 'vague "official" solutions', grokint: 'first-principles breakdowns' },
                                    { feature: 'retention', competitor: '"hope i remember it in 3mo"', grokint: 'active spaced-repetition' },
                                    { feature: 'feedback', competitor: 'binary pass/fail', grokint: 'hints that teach, not tell' },
                                ]} 
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-24 bg-background border-t border-border/50" id="faq">
                <div className="max-w-[1280px] mx-auto px-8">
                    <SectionHeader 
                        eyebrow="faq" 
                        title="common questions" 
                    />
                    <FAQAccordion 
                        items={[
                            { 
                                question: 'is this only for leetcode-style problems?', 
                                answer: "Mostly. We focus on the data structures and algorithms core that defines the technical bar at Big Tech. We don't do frontend frameworks or systems design yet." 
                            },
                            { 
                                question: 'how does spaced repetition work here?', 
                                answer: 'When you solve a problem, we schedule it for review. If you get it right again, the interval widens (3 days, 1 week, 1 month). If you miss it, the interval resets. We keep you in the "forgetting curve" sweet spot.' 
                            },
                            { 
                                question: 'can i use this for free?', 
                                answer: 'The Daily Drill and several foundational topics are free forever. A Pro subscription unlocks the full 400+ question library and advanced learning paths.' 
                            },
                            {
                                question: 'what languages are supported?',
                                answer: 'Python, Java, JavaScript, TypeScript, C++, Go, Rust, Ruby, Swift, Kotlin, PHP, and C#.'
                            }
                        ]} 
                    />
                </div>
            </section>

            {/* CTA */}
            <CTAStrip
                title="start today. first drill takes five minutes."
                bullets={[
                    'no credit card',
                    'free core',
                    '400+ questions',
                    'spaced repetition',
                ]}
                actions={
                    <>
                        <ButtonLink
                            variant="primary"
                            size="lg"
                            href="/register"
                            leftIcon={<span className="text-current/60 mr-0.5">▸</span>}
                        >
                            create account
                        </ButtonLink>
                        <a href="#daily" className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors group">
                            or try a question first <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                        </a>
                    </>
                }
            />
        </div>
    )
}
