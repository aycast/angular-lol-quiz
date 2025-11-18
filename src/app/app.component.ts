import { Component } from '@angular/core';
import { NgFor, NgIf, NgClass } from '@angular/common';

interface Champion {
  id: string;
  name: string;
  title: string;
  role: string;
  region: string;
  description: string;
  imageUrl: string;
  colorClass: string; // CSS sınıfı
}

interface Choice {
  text: string;
  championId: string;
}

interface Question {
  text: string;
  helper?: string;
  choices: Choice[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgFor, NgIf, NgClass],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'Hangi LoL Şampiyonusun?';

  champions: Champion[] = [
    {
      id: 'ahri',
      name: 'Ahri',
      title: 'Dokuz Kuyruklu Tilki',
      role: 'Mage / Assassin',
      region: 'Ionia',
      description:
        'Duygusal, sezgisel ve meraklısın. İnsanları anlamayı, duyguları okumayı ve karşındakini etkilemeyi iyi biliyorsun.',
      imageUrl:
        'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ahri_0.jpg',
      colorClass: 'champion-ahri',
    },
    {
      id: 'yasuo',
      name: 'Yasuo',
      title: 'Serkeş Kılıç',
      role: 'Fighter / Assassin',
      region: 'Ionia',
      description:
        'Özgürlüğüne düşkünsün, biraz inatçısın ama vazgeçmeyen bir yapın var. Tek başına da yürürüm diyorsun.',
      imageUrl:
        'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Yasuo_0.jpg',
      colorClass: 'champion-yasuo',
    },
    {
      id: 'lux',
      name: 'Lux',
      title: 'Parıltılı Leydi',
      role: 'Mage / Support',
      region: 'Demacia',
      description:
        'Pozitif enerji saçıyorsun, ekibini yükseltmeyi seviyorsun. Karamsar ortama bile ışık getiriyorsun.',
      imageUrl:
        'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Lux_0.jpg',
      colorClass: 'champion-lux',
    },
    {
      id: 'garen',
      name: 'Garen',
      title: 'Demacia’nın Kudreti',
      role: 'Fighter / Tank',
      region: 'Demacia',
      description:
        'Sadık, korumacı ve net bir karaktersin. Ne istediğini biliyorsun ve sevdiklerini sonuna kadar savunuyorsun.',
      imageUrl:
        'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Garen_0.jpg',
      colorClass: 'champion-garen',
    },
  ];

  questions: Question[] = [
    {
      text: 'Takım savaşında genelde nasıl oynarsın?',
      helper: 'Playstyle seçimi',
      choices: [
        { text: 'Uzaktan, doğru zamanı beklerim.', championId: 'ahri' },
        { text: 'Rakibin üzerine direkt dalarım.', championId: 'yasuo' },
        { text: 'Takımı korur, uzaktan desteklerim.', championId: 'lux' },
        { text: 'En önde durup hasarı ben tanklarım.', championId: 'garen' },
      ],
    },
    {
      text: 'Bir arkadaşın moral olarak çok düşmüş, ne yaparsın?',
      helper: 'Duygusal tepki',
      choices: [
        { text: 'Onu dinler, ne hissettiğini anlamaya çalışırım.', championId: 'ahri' },
        { text: '“Toparlan, güçlü olmalısın” derim.', championId: 'garen' },
        { text: 'Şakalar yapar, ortamı yumuşatırım.', championId: 'lux' },
        { text: 'Dışarı çıkarır, kafasını dağıtırım.', championId: 'yasuo' },
      ],
    },
    {
      text: 'Risk alman gereken bir durum var, ne yaparsın?',
      helper: 'Risk alma davranışı',
      choices: [
        { text: 'İyi hissediyorsam içgüdülerime güvenirim.', championId: 'ahri' },
        { text: 'Risk almadan ilerleme olmaz, dalarım.', championId: 'yasuo' },
        { text: 'Önce artılarını eksilerini yazarım.', championId: 'lux' },
        { text: 'Takımıma sorar, beraber karar veririm.', championId: 'garen' },
      ],
    },
    {
      text: 'Bir oyun çıktığında seni en çok ne çeker?',
      helper: 'Oyun tercihleri',
      choices: [
        { text: 'Güçlü hikâye ve karakter derinliği.', championId: 'ahri' },
        { text: 'Mekanik zorluk ve skill gerektirmesi.', championId: 'yasuo' },
        { text: 'Görsellik, renkler ve atmosfer.', championId: 'lux' },
        { text: 'Takım oyunu ve strateji hissi.', championId: 'garen' },
      ],
    },
    {
      text: 'Kendini tek kelimeyle tanımlasan?',
      helper: 'Kişilik özeti',
      choices: [
        { text: 'Sezgisel', championId: 'ahri' },
        { text: 'Asi', championId: 'yasuo' },
        { text: 'Pozitif', championId: 'lux' },
        { text: 'Sadık', championId: 'garen' },
      ],
    },
  ];

  currentQuestionIndex = 0;
  answersCount: Record<string, number> = {};
  selectedChampionId: string | null = null;
  quizFinished = false;
  resultChampion: Champion | null = null;

  constructor() {
    this.resetCounts();
  }

  resetCounts() {
    this.answersCount = {};
    this.champions.forEach((c) => (this.answersCount[c.id] = 0));
  }

  get currentQuestion(): Question {
    return this.questions[this.currentQuestionIndex];
  }

  selectChoice(choice: Choice) {
    this.selectedChampionId = choice.championId;
  }

  nextQuestion() {
    if (!this.selectedChampionId) {
      return;
    }

    this.answersCount[this.selectedChampionId]++;

    this.selectedChampionId = null;

    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
    } else {
      this.finishQuiz();
    }
  }

  finishQuiz() {
    this.quizFinished = true;
    let bestChampionId = this.champions[0].id;
    let bestScore = this.answersCount[bestChampionId];

    for (const champ of this.champions) {
      const score = this.answersCount[champ.id];
      if (score > bestScore) {
        bestScore = score;
        bestChampionId = champ.id;
      }
    }

    this.resultChampion = this.champions.find((c) => c.id === bestChampionId) ?? null;
  }

  restartQuiz() {
    this.quizFinished = false;
    this.currentQuestionIndex = 0;
    this.selectedChampionId = null;
    this.resultChampion = null;
    this.resetCounts();
  }
}
