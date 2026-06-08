// 1. 各検索エンジンの設定（ベースとなるURL）

const searchEngines = [

  { name: "Google", className: "google", baseUrl: "https://www.google.com/search?q=" },

  { name: "Bing", className: "bing", baseUrl: "https://www.bing.com/search?q=" },

  { name: "Yahoo! JAPAN", className: "yahoo", baseUrl: "https://search.yahoo.co.jp/search?p=" }

];



const searchInput = document.getElementById('search-input');

const searchBtn = document.getElementById('search-btn');

const enginesContainer = document.getElementById('engines-container');



// 2. 初期状態：ボタン一覧を表示（最初は無効化）

function init() {

  renderButtons("");

}



// 3. ボタン一覧を動的に生成する関数

function renderButtons(query) {

  enginesContainer.innerHTML = "";

  

  // 日本語などの特殊文字をURLで使える形式に変換

  const encodedQuery = encodeURIComponent(query);

  

  searchEngines.forEach(engine => {

    const card = document.createElement('a');

    card.className = `engine-card ${engine.className}`;

    

    if (!query) {

      card.classList.add('disabled');

    }

    

    // 実際の検索URLを生成

    card.href = engine.baseUrl + encodedQuery;

    card.target = "_blank"; // 新しいタブで開く

    

    card.innerHTML = `

      ${engine.name}

      <span>${query ? `「${query}」を検索` : "キーワードを入力"}</span>

    `;

    

    enginesContainer.appendChild(card);

  });

}



// 4. 文字が入力されるたびにリンクのURLをリアルタイム更新

searchInput.addEventListener('input', (e) => {

  const query = e.target.value.trim();

  renderButtons(query);

});



// 5. 「一斉検索」ボタンを押したとき、全エンジンを別タブで同時に開く

searchBtn.addEventListener('click', () => {

  const query = searchInput.value.trim();

  if (!query) return;

  

  const encodedQuery = encodeURIComponent(query);

  

  searchEngines.forEach(engine => {

    window.open(engine.baseUrl + encodedQuery, '_blank');

  });

});



// 6. Enterキーでも一斉検索を発動

searchInput.addEventListener('keypress', (e) => {

  if (e.key === 'Enter') {

    searchBtn.click();

  }

});



// 起動

init(); 

