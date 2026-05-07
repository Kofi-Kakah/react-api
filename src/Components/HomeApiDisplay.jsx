import {
  fetchLeagueDetails,
  fetchLeagues,
  fetchFixtures,
  fetchTopScorers,
  fetchStandings,
  fetchTeamDetails,
  fetchTeams,
  fetchFixtureDetails,
  fetchPlayerDetails,
} from "../Services/api";
import { useEffect, useState } from "react";

const HomeApiDisplay = () => {
  const [leagues, setLeagues] = useState([]);
  const [selectedLeague, setSelectedLeague] = useState(null);
  const [teams, setTeams] = useState([]);
  const [fixtures, setFixtures] = useState([]);
  const [standings, setStandings] = useState([]);
  const [topScorers, setTopScorers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dataLoading, setDataLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  // Fetch leagues on component mount
  useEffect(() => {
    const fetchApiData = async () => {
      try {
        setLoading(true);
        const leaguesData = await fetchLeagues();
        setLeagues(leaguesData.response || []);
        if (leaguesData.response && leaguesData.response.length > 0) {
          setSelectedLeague(leaguesData.response[0]);
        }
      } catch (err) {
        console.error("Error fetching leagues:", err);
        setError("Failed to fetch leagues. Check your API key and network connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchApiData();
  }, []);

  // Fetch teams, fixtures, standings, and top scorers when league changes
  useEffect(() => {
    if (!selectedLeague?.league?.id) return;

    const leagueId = selectedLeague.league.id;
    const fetchLeagueData = async () => {
      try {
        setDataLoading(true);
        setError(null);

        const [teamsData, fixturesData, standingsData, scorersData] =
          await Promise.all([
            fetchTeams(leagueId),
            fetchFixtures(leagueId),
            fetchStandings(leagueId),
            fetchTopScorers(leagueId),
          ]);

        setTeams(teamsData.response || []);
        setFixtures(fixturesData.response || []);
        setStandings(standingsData.response || []);
        setTopScorers(scorersData.response || []);
      } catch (err) {
        console.error("Error fetching league data:", err);
        setError("Failed to fetch league data. Check your API key and network connection.");
      } finally {
        setDataLoading(false);
      }
    };

    fetchLeagueData();
  }, [selectedLeague]);

  if (loading) {
    return <div className="loading">Loading Leagues...</div>;
  }

  // FIX: Extract the flat standings array safely.
  // The API returns: standings.response = [{ league: { standings: [[...]] } }]
  // We need the inner array: response[0].league.standings[0]
  const standingsRows =
    standings.length > 0 && standings[0]?.league?.standings?.[0]
      ? standings[0].league.standings[0]
      : [];

  return (
    <div className="home-container">
      <h1> Football API Dashboard</h1>

      {error && <div className="error-message">{error}</div>}

      {/* League Selector */}
      <div className="league-selector">
        <label htmlFor="league-select">Select League:</label>
        <select
          id="league-select"
          value={selectedLeague?.league?.id || ""}
          onChange={(e) => {
            const league = leagues.find(
              (l) => l.league.id === parseInt(e.target.value)
            );
            setSelectedLeague(league);
          }}
        >
          <option value="">-- Select a League --</option>
          {leagues.map((league) => (
            <option key={league.league.id} value={league.league.id}>
              {league.league.name} - {league.country.name}
            </option>
          ))}
        </select>
      </div>

      {selectedLeague && (
        <div className="selected-league-info">
          <h2>{selectedLeague.league.name}</h2>
          <p className="country">{selectedLeague.country.name}</p>
          <p className="season">Season: {selectedLeague.seasons[0]?.year}</p>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>
        <button
          className={`tab-btn ${activeTab === "teams" ? "active" : ""}`}
          onClick={() => setActiveTab("teams")}
        >
          Teams
        </button>
        <button
          className={`tab-btn ${activeTab === "standings" ? "active" : ""}`}
          onClick={() => setActiveTab("standings")}
        >
          Standings
        </button>
        <button
          className={`tab-btn ${activeTab === "fixtures" ? "active" : ""}`}
          onClick={() => setActiveTab("fixtures")}
        >
          Fixtures
        </button>
        <button
          className={`tab-btn ${activeTab === "topscorers" ? "active" : ""}`}
          onClick={() => setActiveTab("topscorers")}
        >
          Top Scorers
        </button>
      </div>

      {dataLoading && <div className="loading">Loading league data...</div>}

      {/* Tab Content */}
      <div className="tab-content">
        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="overview-section">
            <div className="stats">
              <div className="stat-card">
                <h3>{teams.length}</h3>
                <p>Teams</p>
              </div>
              <div className="stat-card">
                <h3>{fixtures.length}</h3>
                <p>Fixtures</p>
              </div>
              <div className="stat-card">
                <h3>{topScorers.length}</h3>
                <p>Top Scorers</p>
              </div>
            </div>
          </div>
        )}

        {/* Teams Tab */}
        {activeTab === "teams" && (
          <div className="section">
            <h3>Teams ({teams.length})</h3>
            {teams.length > 0 ? (
              <div className="teams-grid">
                {teams.map((team) => (
                  <div key={team.team.id} className="team-card">
                    {team.team.logo && (
                      <img
                        src={team.team.logo}
                        alt={team.team.name}
                        className="team-logo"
                      />
                    )}
                    <h4>{team.team.name}</h4>
                    <p className="team-details">
                      <strong>Founded:</strong> {team.team.founded}
                    </p>
                    <p className="team-details">
                      <strong>Country:</strong> {team.team.country}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p>No teams available</p>
            )}
          </div>
        )}

        {/* Standings Tab */}
        {activeTab === "standings" && (
          <div className="section">
            <h3>League Standings</h3>
            {/* FIX: use the pre-extracted flat standingsRows array instead of
                mapping over the raw standings state and double-indexing */}
            {standingsRows.length > 0 ? (
              <div className="standings-container">
                <table className="standings-table">
                  <thead>
                    <tr>
                      <th>Pos</th>
                      <th>Team</th>
                      <th>P</th>
                      <th>W</th>
                      <th>D</th>
                      <th>L</th>
                      <th>GF</th>
                      <th>GA</th>
                      <th>GD</th>
                      <th>Pts</th>
                    </tr>
                  </thead>
                  <tbody>
                    {standingsRows.map((team) => (
                      <tr
                        key={team.team.id}
                        className={`standing-row ${
                          team.rank <= 4
                            ? "champions"
                            : team.rank <= 6
                              ? "europe"
                              : team.rank >= 18
                                ? "relegation"
                                : ""
                        }`}
                      >
                        <td className="position">{team.rank}</td>
                        <td className="team-name">
                          {team.team.logo && (
                            <img
                              src={team.team.logo}
                              alt={team.team.name}
                              className="small-logo"
                            />
                          )}
                          <span>{team.team.name}</span>
                        </td>
                        <td>{team.all.played}</td>
                        <td>{team.all.win}</td>
                        <td>{team.all.draw}</td>
                        <td>{team.all.lose}</td>
                        <td>{team.all.goals.for}</td>
                        <td>{team.all.goals.against}</td>
                        <td>{team.all.goals.for - team.all.goals.against}</td>
                        <td className="points">
                          <strong>{team.points}</strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>No standings available</p>
            )}
          </div>
        )}

        {/* Fixtures Tab */}
        {activeTab === "fixtures" && (
          <div className="section">
            <h3>Fixtures ({fixtures.length})</h3>
            {fixtures.length > 0 ? (
              <div className="fixtures-list">
                {/* FIX: increased slice from 10 to 20 to match top scorers display */}
                {fixtures.slice(0, 20).map((fixture) => (
                  <div
                    key={fixture.fixture.id}
                    className={`fixture-card ${fixture.fixture.status.short}`}
                  >
                    <div className="fixture-date">
                      {new Date(fixture.fixture.date).toLocaleDateString()}
                    </div>
                    <div className="fixture-match">
                      <div className="team home-team">
                        {fixture.teams.home.logo && (
                          <img src={fixture.teams.home.logo} alt="" />
                        )}
                        <span>{fixture.teams.home.name}</span>
                      </div>
                      <div className="score">
                        {fixture.goals.home !== null ? (
                          <>
                            <span className="goal">{fixture.goals.home}</span>
                            <span className="vs">vs</span>
                            <span className="goal">{fixture.goals.away}</span>
                          </>
                        ) : (
                          <span className="vs">vs</span>
                        )}
                      </div>
                      <div className="team away-team">
                        <span>{fixture.teams.away.name}</span>
                        {fixture.teams.away.logo && (
                          <img src={fixture.teams.away.logo} alt="" />
                        )}
                      </div>
                    </div>
                    <div className="fixture-status">
                      {fixture.fixture.status.long}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>No fixtures available</p>
            )}
          </div>
        )}

        {/* Top Scorers Tab */}
        {activeTab === "topscorers" && (
          <div className="section">
            <h3>Top Scorers</h3>
            {topScorers.length > 0 ? (
              <div className="scorers-list">
                {topScorers.slice(0, 20).map((player, index) => (
                  <div key={player.player.id ?? index} className="scorer-card">
                    <div className="rank">{index + 1}</div>
                    {player.player.photo && (
                      <img
                        src={player.player.photo}
                        alt={player.player.name}
                        className="photo"
                      />
                    )}
                    <div className="player-info">
                      <h4>{player.player.name}</h4>
                      <p className="team">
                        {player.statistics[0]?.team?.name}
                      </p>
                    </div>
                    <div className="stats">
                      <div className="stat">
                        <span className="label">Goals</span>
                        <span className="value">
                          {player.statistics[0]?.goals?.total || 0}
                        </span>
                      </div>
                      <div className="stat">
                        <span className="label">Assists</span>
                        <span className="value">
                          {player.statistics[0]?.goals?.assists || 0}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>No top scorers available</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeApiDisplay;
