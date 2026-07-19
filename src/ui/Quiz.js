// Bölüm sonu değerlendirmesi: toplanan uzantılardan rastgele seçilen 3
// soruluk çoktan seçmeli test. 3 sorudan en az 2'si doğru cevaplanırsa
// geçilir (onPass çağrılır); aksi halde "Tekrar Dene" ile yeniden başlar.

const QUIZ_QUESTION_COUNT = 3;
const QUIZ_PASS_THRESHOLD = 2;
const QUIZ_OPTION_COUNT = 4;
const QUIZ_FEEDBACK_DELAY_MS = 900;

class Quiz {
  constructor(scene, allExtensions) {
    this.scene = scene;
    this.allExtensions = allExtensions;
    // Bazı bölümlerin uzantı sayısı QUIZ_OPTION_COUNT'tan az olabilir
    // (örn. 3 uzantılık bir bölüm); şık sayısı buna göre küçülür.
    this.optionCount = Math.min(QUIZ_OPTION_COUNT, allExtensions.length);
    this.panelWidth = 760;
    this.panelHeight = 460;

    this.container = scene.add.container(GAME_WIDTH / 2, GAME_HEIGHT / 2);
    this.container.setDepth(3000);
    this.container.setVisible(false);

    this.backdrop = scene.add.rectangle(0, 0, GAME_WIDTH * 2, GAME_HEIGHT * 2, 0x000000, 0.65);
    this.container.add(this.backdrop);

    this.panel = scene.add.graphics();
    this.container.add(this.panel);
    this._drawPanel();

    this.titleText = scene.add
      .text(0, -this.panelHeight / 2 + 28, "BÖLÜM SONU TESTİ", {
        fontFamily: "Arial, sans-serif",
        fontSize: "20px",
        fontStyle: "bold",
        color: "#ffffff",
      })
      .setOrigin(0.5);
    this.container.add(this.titleText);

    this.progressText = scene.add
      .text(0, -this.panelHeight / 2 + 68, "", {
        fontFamily: "Arial, sans-serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#2bd9ff",
      })
      .setOrigin(0.5);
    this.container.add(this.progressText);

    this.questionText = scene.add
      .text(0, -110, "", {
        fontFamily: "Arial, sans-serif",
        fontSize: "21px",
        fontStyle: "bold",
        color: "#ffffff",
        align: "center",
        wordWrap: { width: this.panelWidth - 120, useAdvancedWrap: true },
      })
      .setOrigin(0.5);
    this.container.add(this.questionText);

    this.optionButtons = [-20, 40, 100, 160].map((y) => this._createOptionButton(y));

    this.resultText = scene.add
      .text(0, 60, "", {
        fontFamily: "Arial, sans-serif",
        fontSize: "24px",
        fontStyle: "bold",
        color: "#4dffc0",
        align: "center",
      })
      .setOrigin(0.5)
      .setVisible(false);
    this.container.add(this.resultText);

    this.retryButton = scene.add
      .rectangle(0, 160, 220, 56, 0x14213d, 1)
      .setStrokeStyle(3, 0x4dffc0)
      .setVisible(false);
    this.retryLabel = scene.add
      .text(0, 160, "Tekrar Dene", {
        fontFamily: "Arial, sans-serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#ffffff",
      })
      .setOrigin(0.5)
      .setVisible(false);
    this.container.add([this.retryButton, this.retryLabel]);
    this.retryButton.setInteractive({ useHandCursor: true });
    this.retryButton.on("pointerover", () => this.retryButton.setFillStyle(0x1f3a63, 1));
    this.retryButton.on("pointerout", () => this.retryButton.setFillStyle(0x14213d, 1));
    this.retryButton.on("pointerdown", () => {
      this.scene.sound.play("sfxClick", { volume: 0.4 });
      this._startQuestions();
    });
  }

  start(collectedExtensions, onPass) {
    this.pool = collectedExtensions;
    this.onPass = onPass;
    this.container.setVisible(true);
    this._applyBackgroundBlur();
    this._startQuestions();
  }

  _applyBackgroundBlur() {
    const cam = this.scene.cameras.main;
    cam.postFX.clear();
    cam.postFX.addBlur(0, 0.5, 0.5, 2, 0xffffff, 4);
  }

  _clearBackgroundBlur() {
    this.scene.cameras.main.postFX.clear();
  }

  _startQuestions() {
    this.resultText.setVisible(false);
    this.retryButton.setVisible(false);
    this.retryLabel.setVisible(false);
    this._setOptionsVisible(true);

    const picks = Phaser.Utils.Array.Shuffle(this.pool.slice()).slice(0, QUIZ_QUESTION_COUNT);
    this.questions = picks.map((ext) => this._buildQuestion(ext));
    this.currentIndex = 0;
    this.correctCount = 0;

    this._showQuestion();
  }

  _buildQuestion(correctExt) {
    const wrongPool = Phaser.Utils.Array.Shuffle(this.allExtensions.filter((ext) => ext.id !== correctExt.id));
    const wrongs = wrongPool.slice(0, this.optionCount - 1);
    const options = Phaser.Utils.Array.Shuffle([correctExt, ...wrongs]);
    return { correctId: correctExt.id, description: correctExt.description, options };
  }

  _showQuestion() {
    const q = this.questions[this.currentIndex];
    this.progressText.setText(`Soru ${this.currentIndex + 1}/${this.questions.length}`);
    this.questionText.setText(`Hangi uzantı şunu yapar?\n"${q.description}"`);

    this.optionButtons.forEach((btn, i) => {
      const opt = q.options[i];
      if (!opt) {
        btn.setVisible(false);
        btn.icon.setVisible(false);
        btn.label.setVisible(false);
        btn.disableInteractive();
        return;
      }

      btn.option = opt;
      btn.setVisible(true);
      btn.icon.setVisible(true);
      btn.label.setVisible(true);
      btn.icon.setTexture(`ext-${opt.id}`);
      btn.label.setText(opt.label);
      btn.setFillStyle(0x14213d, 1);
      btn.setStrokeStyle(3, 0x2bd9ff);
      btn.setInteractive({ useHandCursor: true });
      btn.removeAllListeners("pointerdown");
      btn.on("pointerdown", () => this._answer(opt.id === q.correctId, btn, q));
    });
  }

  _answer(isCorrect, chosenBtn, q) {
    this.optionButtons.forEach((btn) => {
      if (!btn.option) {
        return;
      }
      btn.disableInteractive();
      if (btn.option.id === q.correctId) {
        btn.setFillStyle(0x1f6f53, 1);
        btn.setStrokeStyle(4, 0x4dffc0);
      } else if (btn === chosenBtn) {
        btn.setFillStyle(0x6f1f2c, 1);
        btn.setStrokeStyle(4, 0xff5050);
      }
    });

    if (isCorrect) {
      this.correctCount++;
    }
    this.scene.sound.play(isCorrect ? "sfxCorrect" : "sfxWrong", { volume: 0.4 });

    this.scene.time.delayedCall(QUIZ_FEEDBACK_DELAY_MS, () => {
      this.currentIndex++;
      if (this.currentIndex < this.questions.length) {
        this._showQuestion();
      } else {
        this._showResult();
      }
    });
  }

  _showResult() {
    this._setOptionsVisible(false);

    const passed = this.correctCount >= QUIZ_PASS_THRESHOLD;
    this.resultText.setColor(passed ? "#4dffc0" : "#ff5050");
    this.resultText.setText(
      passed
        ? `${this.correctCount}/${this.questions.length} doğru!\nBölüm tamamlandı!`
        : `${this.correctCount}/${this.questions.length} doğru.\nTekrar dene!`
    );
    this.resultText.setVisible(true);

    if (passed) {
      this.scene.time.delayedCall(1200, () => {
        this.container.setVisible(false);
        this._clearBackgroundBlur();
        this.onPass();
      });
    } else {
      this.retryButton.setVisible(true);
      this.retryLabel.setVisible(true);
    }
  }

  _setOptionsVisible(visible) {
    this.optionButtons.forEach((btn) => {
      btn.setVisible(visible);
      btn.icon.setVisible(visible);
      btn.label.setVisible(visible);
    });
  }

  _createOptionButton(y) {
    const width = 320;
    const height = 50;

    const bg = this.scene.add.rectangle(0, y, width, height, 0x14213d, 1).setStrokeStyle(3, 0x2bd9ff);
    const icon = this.scene.add.image(-130, y, "ext-txt").setDisplaySize(34, 34);
    const label = this.scene.add
      .text(-95, y, "", {
        fontFamily: "Arial, sans-serif",
        fontSize: "17px",
        fontStyle: "bold",
        color: "#ffffff",
      })
      .setOrigin(0, 0.5);

    bg.icon = icon;
    bg.label = label;
    bg.on("pointerover", () => bg.setFillStyle(0x1f3a63, 1));
    bg.on("pointerout", () => bg.setFillStyle(0x14213d, 1));

    this.container.add([bg, icon, label]);
    return bg;
  }

  _drawPanel() {
    const w = this.panelWidth;
    const h = this.panelHeight;

    this.panel.fillStyle(0x0b1330, 0.97);
    this.panel.fillRoundedRect(-w / 2, -h / 2, w, h, 20);
    this.panel.lineStyle(4, COLORS.circuitLine, 1);
    this.panel.strokeRoundedRect(-w / 2, -h / 2, w, h, 20);

    this.panel.fillStyle(COLORS.circuitLine, 0.15);
    this.panel.fillRoundedRect(-w / 2, -h / 2, w, 56, { tl: 20, tr: 20, bl: 0, br: 0 });
  }
}
