let loadedScript = null;

export default {
    html: /* html */`
<div class="intro-container">
    <div class="icon">👋</div>
    <p>やっほー！</p>
    <ul>
        <li>名前：<strong>rk0exn</strong></li>
        <li>趣味：プログラミング(特に<strong>C#/XAML、Win32、RazorPages</strong>)</li>
        <li>好きなこと：コードを書く(非常に雑、やる気低め)</li>
        <li>一言：役に立てるようなことは、、、あるようでないような...</li>
    </ul>
    <p>こんな人ですが、よろしくお願いいたします！</p>
    <a href="https://github.com/rk0exn" target="_blank">GitHub</a>
    <a href="https://x.com/ik_llmyself" target="_blank">X (旧Twitter)</a>
    <h2>相互リンクなど一覧 (ほぼ追加順)</h2>
    <div class="profile-links-container">
        <a href="https://amanetoki.com" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" src="https://cdn.amanetoki.com/avatar/me.png?size=28"><span>雨音とき (私の彼女)</span>
        </a>
        <a href="https://nanasi-rasi.net" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" src="https://nanasi-rasi.net/favicon.ico"><span>ななしぃ</span>
        </a>
        <a href="https://yana-lp.f5.si" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" src="https://yana-lp.f5.si/icons/favicon.ico"><span>やなぎ</span>
        </a>
        <a href="https://syayo.web.fc2.com" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" src="https://syayo.web.fc2.com/syayo.ico"><span>文学研究会 斜陽派</span>
        </a>
        <a href="https://drsb.f5.si" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" src="https://drsb.f5.si/favicon.ico"><span>dragon_sub</span>
        </a>
        <a href="https://kzng.f5.si" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" src="https://kzng.f5.si/favicon.ico"><span>風止渚</span>
        </a>
        <a href="https://wsn0672.jp" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" src="https://www.google.com/s2/favicons?domain=wsn0672.jp&sz=256"><span>wsn0672</span>
        </a>
        <a href="https://profile.tatsut.jp" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" src="https://profile.tatsut.jp/tatsu.png"><span>tatsu</span>
        </a>
        <a href="https://kirea.jp" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" src="./null.png"><span>Kirea</span>
        </a>
        <a href="https://256server.com" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" src="https://256server.com/favicon.ico"><span>256/にごろ㌠㌨🈂‼</span>
        </a>
        <a href="https://liru.me" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" src="https://liru.me/favicon.png"><span>liru</span>
        </a>
        <a href="https://soichi-portfolio.soichi1208.workers.dev" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" src="./null.png"><span>Soichi</span>
        </a>
        <a href="https://site.l-ituki8000.workers.dev" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" src="https://site.l-ituki8000.workers.dev/icon.png"><span>一樹</span>
        </a>
        <a href="https://keitagame.github.io" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" src="https://keitagame.github.io/GAI.png"><span>かわせけいた</span>
        </a>
        <a href="https://donneko.net" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" src="https://donneko.net/icon.png"><span>丼猫</span></img>
        </a>
        <a href="https://www.imoutoid.net" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" id="imgflg_imoutid"><span>imoutid</span></img>
        </a>
        <a href="https://0x5.f5.si" target="_blank" class="profile-link">
            <img loading="lazy" decoding="async" width="28" height="28" src="https://0x5.f5.si/favicon.ico"><span>0x5</span>
        </a>
        <a href="https://aquabat1.sakura.ne.jp" target="_blank" class="profile-link">
            <img loading="lazy" decoding"async" width="28" height="28" src="https://aquabat1.sakura.ne.jp/favicon.ico"><span>Sub Project</span>
        </a>
    </div>
    <p>相互リンクなどは随時追加予定です...<br><strong>※アイコンが未設定の場合は表示されません。</strong></p>
    <a href="mailto:webmaster@rk0exn.jp?subject=%E5%95%8F%E3%81%84%E5%90%88%E3%82%8F%E3%81%9B">メールで問い合わせる (ほぼ見てない)<br>お返事に1週間以上かかる可能性があります。</a>
</div>
`,
    init() {
        if (loadedScript) return;

        const script = document.createElement('script');
        script.src = './imgflg.js';
        script.async = true;
        script.onerror = () => {
            loadedScript = null;
        };
        document.body.appendChild(script);
        loadedScript = script;
    },
    uninit() {
        if (loadedScript) {
            loadedScript.remove();
            loadedScript = null;
        }
    }
};
