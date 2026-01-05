   const moods = [
      {
        name: "Sad Mood 💔",
        bg: "#0f172a",
        title: "#e5e7eb",
        text: "#c7d2fe",
        btnBg: "#1e293b",
        btnText: "#e5e7eb",
        glow: "#6366f1"
      },
      {
        name: "Happy Mood 😄",
        bg: "#fff7ed",
        title: "#000",
        text: "#7c2d12",
        btnBg: "#facc15",
        btnText: "#000",
        glow: "#f59e0b"
      },
      {
        name: "Romantic Mood ❤️",
        bg: "#ffe4e6",
        title: "#9f1239",
        text: "#be123c",
        btnBg: "#fb7185",
        btnText: "#fff",
        glow: "#f43f5e"
      },
      {
        name: "Chill Mood 😌",
        bg: "#ecfeff",
        title: "#0f172a",
        text: "#0369a1",
        btnBg: "#22d3ee",
        btnText: "#000",
        glow: "#06b6d4"
      },
      {
        name: "Angry Mood 😡",
        bg: "#1f2933",
        title: "#fff",
        text: "#fecaca",
        btnBg: "#dc2626",
        btnText: "#fff",
        glow: "#ef4444"
      },
      {
        name: "Normal Mood 🙂",
        bg: "#f8fafc",
        title: "#000",
        text: "#334155",
        btnBg: "#0f172a",
        btnText: "#fff",
        glow: "#64748b"
      }
    ];

    function changeMood(){
      const mood = moods[Math.floor(Math.random() * moods.length)];

      document.body.style.background = mood.bg;

      const title = document.getElementById("mainTitle");
      title.style.color = mood.title;
      title.style.textShadow = `0 0 20px ${mood.glow}`;

      const text = document.getElementById("moodText");
      text.innerText = mood.name;
      text.style.color = mood.text;
      text.style.textShadow = `0 0 15px ${mood.glow}`;

      const btn = document.getElementById("moodBtn");
      btn.style.background = mood.btnBg;
      btn.style.color = mood.btnText;
      btn.style.boxShadow = `0 0 25px ${mood.glow}`;
    }