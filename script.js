<script>
    const players = [
      { name: "Amira Hassan",   team: "Northwind",   points: 2480, wins: 31, entered: 42, streak: 6 },
      { name: "Daniel Lim",     team: "Redwood",     points: 2315, wins: 27, entered: 40, streak: 2 },
      { name: "Sofia Mendes",   team: "Northwind",   points: 2190, wins: 24, entered: 39, streak: 0 },
      { name: "Kenji Ito",      team: "Blue Heron",  points: 2040, wins: 22, entered: 41, streak: 3 },
      { name: "Priya Nair",     team: "Redwood",     points: 1975, wins: 20, entered: 36, streak: 1 },
      { name: "Oliver Brandt",  team: "Blue Heron",  points: 1820, wins: 18, entered: 38, streak: 0 },
      { name: "Chloe Tan",      team: "Juniper",     points: 1690, wins: 16, entered: 35, streak: 4 },
      { name: "Marcus Reid",    team: "Juniper",     points: 1544, wins: 13, entered: 37, streak: 0 },
      { name: "Yara Haddad",    team: "Northwind",   points: 1402, wins: 11, entered: 33, streak: 2 },
      { name: "Ethan Cole",     team: "Blue Heron",  points: 1218, wins: 9,  entered: 30, streak: 0 },
    ].map(p => ({ ...p, rate: p.wins / p.entered }))
     .sort((a, b) => b.points - a.points)
     .map((p, i) => ({ ...p, rank: i + 1 }));

    const maxPoints = Math.max(...players.map(p => p.points));
    const initials = name => name.split(" ").map(w => w[0]).join("").slice(0, 2);
    const pct = v => (v * 100).toFixed(0) + "%";
    const medalClass = ["first", "second", "third"];

    // Podium: top three, displayed as 2nd · 1st · 3rd
    function renderPodium() {
      const top = players.slice(0, 3);
      const order = [top[1], top[0], top[2]];
      document.getElementById("podium").innerHTML = order.map(p => {
        const cls = medalClass[p.rank - 1];
        return `
          <article class="podium-card ${cls}">
            <div class="medal">${p.rank}</div>
            <div class="avatar">${initials(p.name)}</div>
            <div class="score">
              <h2 class="podium-name">${p.name}</h2>
              <p class="podium-points">${p.points.toLocaleString()}<small>pts</small></p>
            </div>
          </article>`;
      }).join("");
    }

    // Table
    let sortKey = "rank";
    let sortDir = 1;
    let query = "";

    function visibleRows() {
      const q = query.trim().toLowerCase();
      const filtered = players.filter(p =>
        !q || p.name.toLowerCase().includes(q) || p.team.toLowerCase().includes(q));
      const type = document.querySelector(`th[data-key="${sortKey}"]`).dataset.type;
      return filtered.sort((a, b) => {
        const av = a[sortKey], bv = b[sortKey];
        const cmp = type === "str" ? av.localeCompare(bv) : av - bv;
        return cmp * sortDir;
      });
    }

    function renderRows() {
      const rows = visibleRows();
      const body = document.getElementById("rows");
      body.innerHTML = rows.length ? rows.map(p => `
        <tr>
          <td class="rank ${p.rank <= 3 ? "top" : ""}">${p.rank}</td>
          <td>
            <div class="player">
              <span class="initials">${initials(p.name)}</span>
              <span>${p.name}<span class="team">${p.team}</span></span>
            </div>
          </td>
          <td class="num"><strong>${p.points.toLocaleString()}</strong></td>
          <td class="num">${p.wins}</td>
          <td class="num">${pct(p.rate)}</td>
          <td>
            <div class="bar" title="${p.points.toLocaleString()} of ${maxPoints.toLocaleString()} points"><span style="width:${(p.points / maxPoints * 100).toFixed(1)}%"></span></div>
          </td>
          <td><span class="streak ${p.streak ? "" : "none"}">${p.streak ? p.streak + " wins" : "No streak"}</span></td>
        </tr>`).join("")
        : `<tr><td colspan="7" class="empty">No players match “${query.replace(/</g, "&lt;")}”.</td></tr>`;

      document.getElementById("count").textContent = `${rows.length} of ${players.length} players`;
      document.querySelectorAll("th.sortable").forEach(th => {
        const active = th.dataset.key === sortKey;
        th.classList.toggle("sorted", active);
        th.querySelector(".arrow").classList.toggle("up", active && sortDir === 1);
        th.setAttribute("aria-sort", active ? (sortDir === 1 ? "ascending" : "descending") : "none");
      });
    }

    document.querySelectorAll("th.sortable").forEach(th => {
      th.addEventListener("click", () => {
        const key = th.dataset.key;
        if (sortKey === key) sortDir *= -1;
        else { sortKey = key; sortDir = key === "name" || key === "rank" ? 1 : -1; }
        renderRows();
      });
    });

    document.getElementById("search").addEventListener("input", e => {
      query = e.target.value;
      renderRows();
    });

    renderPodium();
    renderRows();
  </script>
